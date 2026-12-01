import { NextRequest, NextResponse } from "next/server";
import { getMessages } from "@/lib/bug-report/store";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`bug-msg:${ip}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { messages: [] },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const sessionId = req.nextUrl.searchParams.get("sessionId") || "";
  if (!/^[a-zA-Z0-9_-]{6,64}$/.test(sessionId)) {
    return NextResponse.json({ messages: [] });
  }

  const list = getMessages(sessionId);
  return NextResponse.json(
    { messages: list },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    }
  );
}
