// Sends a 6-digit code to the email on an order, to prove the customer owns it.
// Same code store and limits as the demo sign-in (lib/demoOtpStore.js).
import { NextResponse } from "next/server";
import { createOtpForEmail, getRecentOtpCount, getRecentIpOtpCount } from "@/lib/demoOtpStore";
import { mailer, clientIp } from "@/lib/fluidsOrders";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  try {
    const { email = "" } = await request.json();
    const addr = String(email).trim().toLowerCase();
    if (!EMAIL_RE.test(addr)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    const ip = clientIp(request);
    if ((await getRecentOtpCount(addr)) >= 5) return NextResponse.json({ error: "Too many codes for this email. Try again in an hour." }, { status: 429 });
    if (ip && (await getRecentIpOtpCount(ip)) >= 20) return NextResponse.json({ error: "Too many codes from this network. Try again later." }, { status: 429 });
    const m = mailer();
    if (!m) return NextResponse.json({ error: "Email is not configured on the server." }, { status: 500 });
    const { otp } = await createOtpForEmail(addr, ip);
    await m.transport.sendMail({
      from: m.from, to: addr, subject: "Your Pradrava order code",
      text: `Your code to confirm your Fluids order is ${otp}\n\nIt expires in 10 minutes. If you did not start an order on pradrava.com, ignore this email.`,
      html: `<p>Your code to confirm your Fluids order:</p><p style="font-size:22px;font-weight:700;letter-spacing:2px">${otp}</p><p>It expires in 10 minutes. If you did not start an order on pradrava.com, ignore this email.</p>`,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[ORDER_CODE_ERROR]", error);
    return NextResponse.json({ error: "Could not send the code right now." }, { status: 500 });
  }
}
