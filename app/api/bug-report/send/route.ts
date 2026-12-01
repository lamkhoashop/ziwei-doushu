import { NextRequest, NextResponse } from "next/server";
import { addUserMessage } from "@/lib/bug-report/store";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`bug-send:${ip}`, 5, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Bạn gửi phản hồi quá nhanh, vui lòng thử lại sau ít phút." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => ({}));
    const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
    const textRaw = typeof body.text === "string" ? body.text.trim() : "";
    const nameRaw = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
    const pageUrl = typeof body.pageUrl === "string" ? body.pageUrl.slice(0, 300) : "";
    const screen = typeof body.screen === "string" ? body.screen.slice(0, 40) : "";
    const userAgent = typeof body.userAgent === "string" ? body.userAgent.slice(0, 200) : "";

    if (!/^[a-zA-Z0-9_-]{6,64}$/.test(sessionId) || !textRaw || textRaw.length > 2000) {
      return NextResponse.json(
        { error: "Nội dung báo lỗi không hợp lệ hoặc vượt quá 2000 ký tự" },
        { status: 400 }
      );
    }

    const text = textRaw;
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

    if (!token || !adminChatId) {
      return NextResponse.json({ error: "Chưa cấu hình Telegram Bot" }, { status: 500 });
    }

    const senderName = nameRaw || `Khách (#${sessionId.slice(0, 4)})`;

    // Lưu log tin nhắn vào store bền vững và xác định xem có phải phiên mới không
    const { isNewSession } = addUserMessage(sessionId, senderName, text);

    // Soạn tin thông báo HTML an toàn cho Telegram
    const safeName = escapeHtml(senderName);
    const safeText = escapeHtml(text);
    const safeUrl = escapeHtml(pageUrl || "Không rõ");
    const safeScreen = escapeHtml(screen || "Không rõ");
    const safeUa = escapeHtml(userAgent ? userAgent.slice(0, 70) + "..." : "Unknown");

    let messageHtml = "";
    if (isNewSession) {
      // 1. Bắt đầu phiên mới: Gửi đầy đủ thông số kỹ thuật (URL, màn hình, thiết bị)
      messageHtml =
        `🚨 <b>BÁO CÁO SỰ CỐ / LỖI WEBSITE</b>\n` +
        `────────────────────────\n` +
        `👤 <b>Người báo:</b> ${safeName}\n` +
        `📍 <b>Trang lỗi:</b> <code>${safeUrl}</code>\n` +
        `💻 <b>Thiết bị:</b> ${safeScreen} | <i>${safeUa}</i>\n` +
        `🔖 <b>Mã Ticket:</b> <code>#${sessionId}</code>\n\n` +
        `📝 <b>Nội dung sự cố:</b>\n"${safeText}"\n` +
        `────────────────────────\n` +
        `👇 <i>Chạm vào nút bên dưới để trả lời đúng cho khách này:</i>`;
    } else {
      // 2. Khách nhắn tiếp trong cùng phiên: Gửi cực kỳ gọn gàng, không lặp lại thông số rườm rà
      messageHtml =
        `💬 <b>Khách nhắn tiếp (${safeName} · <code>#${sessionId}</code>):</b>\n` +
        `"${safeText}"`;
    }

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: adminChatId,
        text: messageHtml,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: `💬 Trả lời ${safeName} (#${sessionId})`,
                callback_data: `reply:${sessionId}`,
              },
            ],
          ],
        },
      }),
    });

    const data = await res.json();
    if (!data.ok) {
      return NextResponse.json({ error: data.description || "Gửi tin thất bại" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Lỗi máy chủ nội bộ" }, { status: 500 });
  }
}
