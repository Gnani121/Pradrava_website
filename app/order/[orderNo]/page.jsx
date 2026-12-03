import Link from "next/link";
import { getOrderStatus } from "@/lib/fluidsOrders";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your order", robots: { index: false, follow: false } };

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const STATUS = {
  awaiting_payment: "Waiting for your payment",
  paid: "Payment received — we are setting up your system",
  setting_up: "Setting up your system",
  ready: "Your system is ready — check your email",
  cancelled: "Cancelled",
  failed: "Setting up is taking longer than usual — we are on it",
};

export default async function OrderStatusPage({ params, searchParams }) {
  const { orderNo } = await params;
  const sp = (await searchParams) || {};
  const o = await getOrderStatus(orderNo, sp.t).catch(() => null);
  if (!o) {
    return (
      <div className="container page-stack">
        <div className="product-page-hero fluids-hero"><h1 className="hero-title">Order not found</h1>
          <p className="hero-subtitle">Open the link from your order email. If it still does not work, <Link href="/contact">contact us</Link> with your order number.</p></div>
      </div>
    );
  }
  const q = o.quote || {};
  return (
    <div className="container page-stack">
      <div className="product-page-hero fluids-hero">
        <p className="eyebrow">{q.trial ? "Free trial" : "Order"} {o.order_no}</p>
        <h1 className="hero-title">{STATUS[o.status] || o.status}</h1>
        {sp.new && <p className="hero-subtitle">{q.trial ? "Thank you — your free trial is being set up." : "Thank you — your order is placed."} We have emailed you a copy and this link.</p>}
      </div>
      <div className="section-block">
        <ol className="order-steps">
          {o.steps.map((s) => <li key={s.key} className={s.done ? "done" : ""}>{s.label}{s.at ? ` · ${new Date(s.at).toLocaleDateString("en-IN")}` : ""}</li>)}
        </ol>
        {o.status === "cancelled" && <p className="estimator-note">Reason: {o.cancel_reason}</p>}
        {o.status === "ready" && <p className="estimator-note">We have emailed you a link to set your password (it works once, for 7 days). Then sign in at <a href="https://app.pradrava.com">app.pradrava.com</a>. Did not get it? Check spam, or <Link href="/contact">contact us</Link>.</p>}
      </div>
      {q.trial ? null : o.payment && (
        <div className="section-block feature-panel">
          <h3>How to pay {money(o.payment.amount)}</h3>
          {o.payment.instructions && <p>{o.payment.instructions}</p>}
          {o.payment.bank_details && <pre className="order-bank">{o.payment.bank_details}</pre>}
          <p><strong>Payment reference:</strong> {o.payment.reference}</p>
        </div>
      )}
      {!q.trial && (
      <div className="section-block">
        <div className="price-table-wrap">
          <table className="price-table">
            <caption>{o.company_name} · {q.bundle?.name}, {q.band?.name} · billed {q.billing_cycle}</caption>
            <tbody>
              {(q.lines || []).map((l, i) => <tr key={i}><td>{l.label}</td><td className="num">{money(l.amount)}</td></tr>)}
              {q.discount && <tr><td>{q.discount.label}</td><td className="num">−{money(q.discount.amount)}</td></tr>}
              <tr><td>Before GST</td><td className="num">{money(q.taxable_amount)}</td></tr>
              <tr><td>GST {q.gst_rate}%</td><td className="num">{money(Number(q.cgst) + Number(q.sgst) + Number(q.igst))}</td></tr>
              {Number(q.round_off || 0) !== 0 && <tr><td>Round off</td><td className="num">{money(q.round_off)}</td></tr>}
              <tr><td><strong>Total</strong></td><td className="num"><strong>{money(q.total)}</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      )}
    </div>
  );
}
