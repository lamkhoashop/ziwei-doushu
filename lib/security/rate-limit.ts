import type { NextRequest } from 'next/server';

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

const buckets = new Map<string, number[]>();
const MAX_BUCKETS = 5000;

export function getClientIp(req: NextRequest): string {
  const cf = req.headers.get('cf-connecting-ip')?.trim();
  if (cf) return cf;

  const xff = req.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return 'unknown';
}

export function checkRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;

  // Tự dọn bộ nhớ khi map quá lớn để tránh phình RAM
  if (buckets.size > MAX_BUCKETS) {
    for (const [k, timestamps] of buckets) {
      if (timestamps.length === 0 || timestamps[timestamps.length - 1] <= cutoff) {
        buckets.delete(k);
      }
      if (buckets.size <= MAX_BUCKETS * 0.8) break;
    }
    if (buckets.size > MAX_BUCKETS) {
      buckets.clear();
    }
  }

  const existing = buckets.get(key) || [];
  const valid = existing.filter((t) => t > cutoff);

  if (valid.length >= limit) {
    const oldest = valid[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, valid);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec,
    };
  }

  valid.push(now);
  buckets.set(key, valid);
  return {
    allowed: true,
    remaining: Math.max(0, limit - valid.length),
    retryAfterSec: 0,
  };
}

export function createConcurrencyGate(maxConcurrent: number) {
  let active = 0;
  const waiters: Array<{ resolve: (release: () => void) => void; reject: (err: Error) => void; timer: NodeJS.Timeout }> = [];

  const next = () => {
    while (active < maxConcurrent && waiters.length > 0) {
      const w = waiters.shift();
      if (!w) break;
      clearTimeout(w.timer);
      active++;
      let released = false;
      w.resolve(() => {
        if (!released) {
          released = true;
          active = Math.max(0, active - 1);
          next();
        }
      });
    }
  };

  return {
    acquire(timeoutMs = 15_000): Promise<() => void> {
      if (active < maxConcurrent) {
        active++;
        let released = false;
        return Promise.resolve(() => {
          if (!released) {
            released = true;
            active = Math.max(0, active - 1);
            next();
          }
        });
      }

      if (waiters.length >= maxConcurrent * 4) {
        return Promise.reject(new Error('busy'));
      }

      return new Promise<() => void>((resolve, reject) => {
        const entry = {
          resolve,
          reject,
          timer: setTimeout(() => {
            const idx = waiters.indexOf(entry);
            if (idx >= 0) waiters.splice(idx, 1);
            reject(new Error('busy'));
          }, timeoutMs),
        };
        waiters.push(entry);
      });
    },
  };
}
