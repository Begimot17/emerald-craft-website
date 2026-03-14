import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  const body = await req.json();
  const { name, phone, service, message } = body;

  if (!name || !phone || !service || !message) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const text = [
    '🏗 *New Lead — Emerald Craft*',
    '',
    `👤 *Name:* ${name}`,
    `📱 *Phone:* ${phone}`,
    `🔧 *Service:* ${service}`,
    `💬 *Message:*\n${message}`,
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'Markdown',
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Telegram API error' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
