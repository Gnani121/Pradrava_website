// Exact price for an order before the customer confirms it: the Fluids API checks
// the order (GSTINs, states, limits) and prices it from the live price book.
// Nothing is stored and no email code is used.
import { NextResponse } from "next/server";
import { postOrder } from "@/lib/fluidsOrders";

export async function POST(request) {
  try {
    const { order } = await request.json();
    if (!order || typeof order !== "object") return NextResponse.json({ error: "Nothing to price." }, { status: 400 });
    const { status, body } = await postOrder({ ...order, product: "fluids", email_verified: true, dry_run: true });
    return NextResponse.json(body, { status });
  } catch (error) {
    console.error("[ORDER_QUOTE_ERROR]", error);
    return NextResponse.json({ error: "Could not work out the price right now." }, { status: 500 });
  }
}
