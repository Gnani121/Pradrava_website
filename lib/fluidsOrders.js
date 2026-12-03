// Server-only helpers for online orders: Pradrava's SMTP, the signed call to the
// Fluids API (POST /public/orders), and the status read. See the console's
// PLATFORM_CONSOLE.md "Orders" for the contract.
import crypto from "node:crypto";
import nodemailer from "nodemailer";

export const FLUIDS_API = (process.env.FLUIDS_API_URL || "https://fluids-v3.vercel.app").replace(/\/+$/, "");

export function mailer() {
  const host = process.env.SMTP_HOST; const user = process.env.SMTP_USER; const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const transport = nodemailer.createTransport({
    host, port: Number(process.env.SMTP_PORT || "587"),
    secure: String(process.env.SMTP_SECURE || "false").toLowerCase() === "true", auth: { user, pass },
  });
  return { transport, from: process.env.CONTACT_FROM_EMAIL || user };
}

export function clientIp(request) {
  const fwd = request.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : request.headers.get("x-real-ip") || "").trim().slice(0, 64) || null;
}

/** POST a signed order to Fluids. Returns { status, body }. */
export async function postOrder(order) {
  const secret = process.env.WEBSITE_ORDER_SECRET || "";
  if (secret.length < 32) return { status: 503, body: { error: "Online orders are not set up yet. Please contact us." } };
  const ts = Date.now();
  const payload = JSON.stringify(order);
  const signature = crypto.createHmac("sha256", secret).update(`${ts}.${payload}`).digest("hex");
  const res = await fetch(`${FLUIDS_API}/public/orders`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-website-timestamp": String(ts), "x-website-signature": signature },
    body: payload, cache: "no-store", signal: AbortSignal.timeout(20000),
  });
  const body = await res.json().catch(() => ({ error: "Unexpected reply from the order system." }));
  return { status: res.status, body };
}

export async function getOrderStatus(orderNo, token) {
  const res = await fetch(`${FLUIDS_API}/public/orders/${encodeURIComponent(orderNo)}?t=${encodeURIComponent(token || "")}`,
    { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  return res.json();
}
