import fs from 'fs';
import path from 'path';

export interface BugMessage {
  id: string;
  sender: 'user' | 'admin';
  text: string;
  time: number;
}

export interface TicketData {
  userName: string;
  lastUpdated: number;
  messages: BugMessage[];
}

export interface BugStoreData {
  lastSessionId: string | null;
  tickets: Record<string, TicketData>;
}

const STORE_FILE = process.platform === 'win32'
  ? path.join(process.cwd(), '.bug_store.json')
  : '/tmp/ziwei_bug_store.json';

const MAX_TICKETS = 500;
const MAX_MESSAGES_PER_TICKET = 50;
const RESERVED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isSafeSessionKey(key: string | null | undefined): key is string {
  return Boolean(key && !RESERVED_KEYS.has(key) && /^[a-zA-Z0-9_-]{4,64}$/.test(key));
}

function hasOwn<T extends object>(obj: T, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

// In-memory cache + mtime tracking để tránh đọc lại ổ đĩa liên tục
let memStore: BugStoreData = {
  lastSessionId: null,
  tickets: {},
};
let lastMtimeMs = -1;

function loadStore(): BugStoreData {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const stat = fs.statSync(STORE_FILE);
      if (stat.mtimeMs === lastMtimeMs) {
        return memStore;
      }
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const cleanTickets: Record<string, TicketData> = {};
        const rawTickets = parsed.tickets && typeof parsed.tickets === 'object' ? parsed.tickets : {};
        for (const key of Object.keys(rawTickets)) {
          if (isSafeSessionKey(key)) {
            cleanTickets[key] = rawTickets[key];
          }
        }
        memStore = {
          lastSessionId: isSafeSessionKey(parsed.lastSessionId) ? parsed.lastSessionId : null,
          tickets: cleanTickets,
        };
        lastMtimeMs = stat.mtimeMs;
        return memStore;
      }
    }
  } catch (err) {
    console.error('Error reading bug store file:', err);
  }
  return memStore;
}

function pruneOldTickets() {
  const keys = Object.keys(memStore.tickets);
  if (keys.length <= MAX_TICKETS) return;
  keys.sort((a, b) => memStore.tickets[a].lastUpdated - memStore.tickets[b].lastUpdated);
  const toDelete = keys.length - MAX_TICKETS;
  for (let i = 0; i < toDelete; i++) {
    delete memStore.tickets[keys[i]];
  }
}

function persistStore() {
  try {
    pruneOldTickets();
    fs.writeFileSync(STORE_FILE, JSON.stringify(memStore, null, 2), 'utf-8');
    lastMtimeMs = fs.statSync(STORE_FILE).mtimeMs;
  } catch (err) {
    console.error('Error saving bug store file:', err);
  }
}

// Khởi tạo load từ disk một lần ban đầu
loadStore();

export function setActiveSession(sessionId: string): TicketData | null {
  if (!isSafeSessionKey(sessionId)) return null;
  loadStore();
  memStore.lastSessionId = sessionId;
  persistStore();
  return hasOwn(memStore.tickets, sessionId) ? memStore.tickets[sessionId] : null;
}

export function addUserMessage(sessionId: string, userName: string, text: string): { isNewSession: boolean } {
  if (!isSafeSessionKey(sessionId)) return { isNewSession: false };
  loadStore();

  const existingTicket = hasOwn(memStore.tickets, sessionId) ? memStore.tickets[sessionId] : undefined;
  // Coi là phiên mới nếu chưa có tin nhắn nào hoặc tin nhắn trước đã cách hơn 2 tiếng
  const TWO_HOURS = 2 * 60 * 60 * 1000;
  const isNewSession = !existingTicket ||
    existingTicket.messages.length === 0 ||
    (Date.now() - existingTicket.lastUpdated > TWO_HOURS);

  if (!hasOwn(memStore.tickets, sessionId)) {
    memStore.tickets[sessionId] = {
      userName: userName || `Khách (#${sessionId.slice(0, 4)})`,
      lastUpdated: Date.now(),
      messages: [],
    };
  }

  const ticket = memStore.tickets[sessionId];
  memStore.lastSessionId = sessionId;
  ticket.userName = userName || ticket.userName;
  ticket.lastUpdated = Date.now();
  ticket.messages.push({
    id: `${Date.now()}-user`,
    sender: 'user',
    text,
    time: Date.now(),
  });
  if (ticket.messages.length > MAX_MESSAGES_PER_TICKET) {
    ticket.messages = ticket.messages.slice(-MAX_MESSAGES_PER_TICKET);
  }

  persistStore();

  return { isNewSession };
}

export function addAdminMessage(
  preferredSessionId: string | null,
  text: string
): { success: boolean; targetSessionId: string | null; userName: string } {
  loadStore();

  // 1. Ưu tiên sessionId nếu được truyền vào chính xác
  let targetId =
    isSafeSessionKey(preferredSessionId) && hasOwn(memStore.tickets, preferredSessionId)
      ? preferredSessionId
      : null;

  // 2. Nếu không tìm thấy, fallback về session vừa gửi lỗi gần đây nhất
  if (!targetId) {
    if (isSafeSessionKey(memStore.lastSessionId) && hasOwn(memStore.tickets, memStore.lastSessionId)) {
      targetId = memStore.lastSessionId;
    } else {
      const allIds = Object.keys(memStore.tickets);
      if (allIds.length > 0) {
        allIds.sort((a, b) => memStore.tickets[b].lastUpdated - memStore.tickets[a].lastUpdated);
        targetId = allIds[0];
      }
    }
  }

  if (!targetId || !hasOwn(memStore.tickets, targetId)) {
    return { success: false, targetSessionId: null, userName: '' };
  }

  const ticket = memStore.tickets[targetId];
  ticket.messages.push({
    id: `${Date.now()}-admin`,
    sender: 'admin',
    text,
    time: Date.now(),
  });
  if (ticket.messages.length > MAX_MESSAGES_PER_TICKET) {
    ticket.messages = ticket.messages.slice(-MAX_MESSAGES_PER_TICKET);
  }
  ticket.lastUpdated = Date.now();

  persistStore();

  return {
    success: true,
    targetSessionId: targetId,
    userName: ticket.userName,
  };
}

export function getMessages(sessionId: string): BugMessage[] {
  if (!isSafeSessionKey(sessionId)) return [];
  loadStore();
  return hasOwn(memStore.tickets, sessionId) ? memStore.tickets[sessionId].messages : [];
}
