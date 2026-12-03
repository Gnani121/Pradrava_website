// Sends an email for the Platform Console (order received / payment received /
// cancelled), so Pradrava's mailbox password is kept only on the website.
// Signed by the Fluids API with WEBSITE_ORDER_SECRET:
//   x-website-signature = hex HMAC-SHA256(secret, `${x-website-timestamp}.${raw body}`)
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { mailer } from "@/lib/fluidsOrders";

export async function POST(request) {
  const secret = process.env.WEBSITE_ORDER_SECRET || "";
  if (secret.length < 32) return NextResponse.json({ error: "not configured" }, { status: 503 });
  const raw = await request.text();
  const ts = Number(request.headers.get("x-website-timestamp"));
  const sig = String(request.headers.get("x-website-signature") || "");
  const want = crypto.createHmac("sha256", secret).update(`${ts}.${raw}`).digest("hex");
  const ok = ts && Math.abs(Date.now() - ts) < 5 * 60_000 && sig.length === want.length
    && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want));
  if (!ok) return NextResponse.json({ error: "bad signature" }, { status: 401 });
  let mail;
  try { mail = JSON.parse(raw); } catch { return NextResponse.json({ error: "bad body" }, { status: 400 }); }
  if (!mail?.to || !mail?.subject || !mail?.text) return NextResponse.json({ error: "to, subject and text are required" }, { status: 400 });
  const m = mailer();
  if (!m) return NextResponse.json({ error: "email is not configured on the website" }, { status: 503 });
  try {
    await m.transport.sendMail({ from: m.from, to: mail.to, subject: String(mail.subject).slice(0, 200), text: String(mail.text).slice(0, 20000), ...(mail.html ? { html: String(mail.html) } : {}) });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[PLATFORM_MAIL_ERROR]", error);
    return NextResponse.json({ error: "send failed" }, { status: 502 });
  }
}
