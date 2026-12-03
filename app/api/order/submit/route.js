// Places an order: checks the email code, then posts the order, signed, to the
// Fluids API, which works out the price from the console's live price book.
import { NextResponse } from "next/server";
import { verifyOtpForEmail } from "@/lib/demoOtpStore";
import { postOrder, clientIp } from "@/lib/fluidsOrders";

export async function POST(request) {
  try {
    const body = await request.json();
    const { code, order } = body || {};
    if (!order || typeof order !== "object") return NextResponse.json({ error: "Nothing to order." }, { status: 400 });
    const email = String(order?.contact?.email || "").trim().toLowerCase();
    const check = await verifyOtpForEmail(email, code);
    if (!check.ok) return NextResponse.json({ error: check.reason || "That code is not right." }, { status: 400 });
    const { status, body: out } = await postOrder({
      ...order,
      product: "fluids",
      email_verified: true,
      source: { ip: clientIp(request), user_agent: (request.headers.get("user-agent") || "").slice(0, 400), referrer: (request.headers.get("referer") || "").slice(0, 400) },
    });
    return NextResponse.json(out, { status });
  } catch (error) {
    console.error("[ORDER_SUBMIT_ERROR]", error);
    return NextResponse.json({ error: "Could not place the order right now. Please try again or contact us." }, { status: 500 });
  }
}
