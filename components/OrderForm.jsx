"use client";

// Online order for a Fluids subscription. Three steps: what you need -> your
// company -> check the exact price and confirm with a code sent to your email.
// The figure shown while choosing is an estimate from the price book; the exact
// price comes from the Fluids API (it prices the order from the console's live
// price book) before you confirm, and that is the price on the order.

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { approx, inr, priceOf, offerFor } from "@/data/pricing";

const STATES = [
  ["01", "Jammu and Kashmir"], ["02", "Himachal Pradesh"], ["03", "Punjab"], ["04", "Chandigarh"], ["05", "Uttarakhand"],
  ["06", "Haryana"], ["07", "Delhi"], ["08", "Rajasthan"], ["09", "Uttar Pradesh"], ["10", "Bihar"], ["11", "Sikkim"],
  ["12", "Arunachal Pradesh"], ["13", "Nagaland"], ["14", "Manipur"], ["15", "Mizoram"], ["16", "Tripura"], ["17", "Meghalaya"],
  ["18", "Assam"], ["19", "West Bengal"], ["20", "Jharkhand"], ["21", "Odisha"], ["22", "Chhattisgarh"], ["23", "Madhya Pradesh"],
  ["24", "Gujarat"], ["26", "Dadra and Nagar Haveli and Daman and Diu"], ["27", "Maharashtra"], ["29", "Karnataka"], ["30", "Goa"],
  ["31", "Lakshadweep"], ["32", "Kerala"], ["33", "Tamil Nadu"], ["34", "Puducherry"], ["35", "Andaman and Nicobar Islands"],
  ["36", "Telangana"], ["37", "Andhra Pradesh"], ["38", "Ladakh"],
];

// Friendlier names for the fields the server reports problems on.
function fieldLabel(path) {
  const m = /^branches\.(\d+)\.(\w+)$/.exec(path);
  if (m) return `Branch ${Number(m[1]) + 1} ${{ gstin: "GSTIN", state_code: "state", name: "name" }[m[2]] || m[2]}`;
  return ({ "company.gstin": "Company GSTIN", "company.state_code": "Company state", "company.name": "Company name", "company.address": "Billing address",
    "contact.email": "Work email", "contact.phone": "Phone", "contact.name": "Your name", user_count: "Users", billing_cycle: "Billing", bundle_id: "Bundle" })[path] || path;
}

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function StateSelect({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {STATES.map(([c, n]) => <option key={c} value={c}>{c} — {n}</option>)}
    </select>
  );
}

export default function OrderForm({ book, initial = {}, trial = null }) {
  // trial = { days, users } turns this into the free-trial form: no choices, one branch, no payment.
  const router = useRouter();
  const [step, setStep] = useState(trial ? 2 : 1);
  const [sel, setSel] = useState({
    tier: initial.tier === "dedicated" ? "dedicated" : "shared",
    bundle_id: book.bundles.some((b) => b.id === initial.bundle) ? initial.bundle : (book.bundles.find((b) => b.popular) || book.bundles[0]).id,
    band_id: book.bands.some((b) => b.id === initial.band) ? initial.band : book.bands[0].id,
    billing_cycle: initial.tier === "dedicated" ? "yearly" : "yearly",
    user_count: book.bands[0].users,
  });
  const [company, setCompany] = useState({ name: "", address: "", state_code: "29", gstin: "" });
  const [branches, setBranches] = useState([{ name: "", state_code: "29", gstin: "" }]);
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [quote, setQuote] = useState(null);
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [agree, setAgree] = useState(false);

  const band = book.bands.find((b) => b.id === sel.band_id) || book.bands[0];
  const bundle = book.bundles.find((b) => b.id === sel.bundle_id) || book.bundles[0];
  const estimate = useMemo(() => {
    const first = priceOf(book, bundle, band, sel.tier);
    const more = first * book.constants.additionalBranchFactor * (branches.length - 1);
    const extra = Math.max(0, sel.user_count - band.users) * band.extraUser;
    const hosting = sel.tier === "dedicated" ? band.hosting : 0;
    return first + more + extra + hosting;
  }, [book, bundle, band, sel, branches.length]);

  const setS = (k, v) => setSel((s) => ({ ...s, [k]: v, ...(k === "tier" && v === "dedicated" ? { billing_cycle: "yearly" } : {}) }));
  const order = () => ({
    ...(trial ? { kind: "trial" } : {}),
    tier: trial ? "shared" : sel.tier, bundle_id: sel.bundle_id, band_id: sel.band_id, billing_cycle: sel.billing_cycle,
    user_count: trial ? trial.users : Math.max(1, Number(sel.user_count) || 1),
    company: { ...company, gstin: company.gstin.trim().toUpperCase() || null },
    branches: branches.map((b) => ({ ...b, gstin: b.gstin.trim().toUpperCase() || null })),
    contact: { name: contact.name, email: contact.email.trim().toLowerCase(), phone: contact.phone.trim() || null },
    terms_accepted: true,
  });
  const showErrors = (body) => setErrors(Array.isArray(body?.details) ? body.details.map((d) => `${fieldLabel(d.field)}: ${d.message}`) : [body?.error || "Something went wrong."]);

  async function priceIt() {
    setBusy(true); setErrors([]);
    try {
      const res = await fetch("/api/order/quote", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ order: order() }) });
      const body = await res.json();
      if (!res.ok) { showErrors(body); return; }
      setQuote(body.quote); setStep(3);
    } catch { setErrors(["Could not reach the order system. Check your connection and try again."]); }
    finally { setBusy(false); }
  }
  async function sendCode() {
    setBusy(true); setErrors([]);
    try {
      const res = await fetch("/api/order/request-code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: contact.email }) });
      const body = await res.json();
      if (!res.ok) showErrors(body); else setCodeSent(true);
    } finally { setBusy(false); }
  }
  async function place() {
    setBusy(true); setErrors([]);
    try {
      const res = await fetch("/api/order/submit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code, order: order() }) });
      const body = await res.json();
      if (!res.ok) { showErrors(body); return; }
      router.push(`/order/${encodeURIComponent(body.order_no)}?t=${encodeURIComponent(body.status_token)}&new=1`);
    } finally { setBusy(false); }
  }

  const companyOk = company.name.trim().length >= 2 && company.address.trim().length >= 5 && branches.every((b) => b.name.trim())
    && contact.name.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.email.trim());

  return (
    <div className="estimator order-form">
      <ol className="order-steps">
        {["What you need", "Your company", "Confirm"].map((t, i) => <li key={t} className={step === i + 1 ? "current" : step > i + 1 ? "done" : ""}>{i + 1}. {t}</li>)}
      </ol>

      {errors.length > 0 && (
        <div className="order-errors" role="alert">
          <strong>Please fix:</strong>
          <ul>{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
        </div>
      )}

      {step === 1 && (
        <>
          <div className="estimator-inputs">
            <label><span>Bundle</span>
              <select value={sel.bundle_id} onChange={(e) => setS("bundle_id", e.target.value)}>
                {book.bundles.map((b) => <option key={b.id} value={b.id}>{b.name} — {b.adds}</option>)}
              </select></label>
            <label><span>Size of your operation</span>
              <select value={sel.band_id} onChange={(e) => { setS("band_id", e.target.value); const b = book.bands.find((x) => x.id === e.target.value); if (b) setS("user_count", b.users); }}>
                {book.bands.map((b) => <option key={b.id} value={b.id}>{b.name} — {b.cylinders}</option>)}
              </select></label>
            <label><span>Where it runs</span>
              <select value={sel.tier} onChange={(e) => setS("tier", e.target.value)}>
                <option value="shared">Our cloud (shared)</option>
                <option value="dedicated">Your own dedicated database</option>
              </select></label>
            <label><span>Billing</span>
              <select value={sel.billing_cycle} onChange={(e) => setS("billing_cycle", e.target.value)} disabled={sel.tier === "dedicated"}>
                <option value="yearly">Yearly, in advance</option>
                {sel.tier !== "dedicated" && <option value="monthly">Monthly</option>}
              </select></label>
            <label><span>Named users in total</span>
              <input type="number" min={1} max={5000} value={sel.user_count} onChange={(e) => setS("user_count", e.target.value)} /></label>
            <label><span>Branches</span>
              <input type="number" min={1} max={50} value={branches.length} onChange={(e) => {
                const n = Math.max(1, Math.min(50, Number(e.target.value) || 1));
                setBranches((bs) => n > bs.length ? [...bs, ...Array.from({ length: n - bs.length }, () => ({ name: "", state_code: company.state_code, gstin: "" }))] : bs.slice(0, n));
              }} /></label>
          </div>
          <div className="estimator-result">
            <div><span>About, per month before GST</span><strong>{inr(approx(estimate))}</strong>
              <small>{offerFor(book, sel.tier)
                ? `${sel.billing_cycle === "yearly" ? "Billed for 12 months" : "Billed monthly"}; the ${book.launchOffer.name.toLowerCase()} (${Math.round(book.launchOffer.pct * 100)}% off the first year) is applied on the next step.`
                : sel.billing_cycle === "yearly" ? "Billed for 12 months; the discount for paying a year in advance is applied on the next step." : "Billed monthly."}</small></div>
          </div>
          {sel.tier === "dedicated" && <p className="estimator-note">A dedicated database is set up for you after payment and is billed a year in advance. There is no free trial on it.</p>}
          <p className="estimator-note">Want to try first? <Link href="/trial/fluids">Start a free trial</Link>. Need the one-time licence? <Link href="/contact?interest=pricing-quote">Ask for a quote</Link>.</p>
          <div className="hero-actions"><button className="btn btn-primary" onClick={() => setStep(2)}>Next: your company</button></div>
        </>
      )}

      {step === 2 && (
        <>
          <h3 className="estimator-heading">Your company</h3>
          <div className="estimator-inputs">
            <label><span>Registered company name</span><input value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} placeholder="Sri Balaji Industrial Gases Pvt Ltd" /></label>
            <label><span>GSTIN</span><input value={company.gstin} maxLength={15} onChange={(e) => {
              const g = e.target.value.toUpperCase(); const code = g.slice(0, 2);
              // The state follows the GSTIN's first two digits, and so does a branch still on the old company state.
              if (/^\d{2}$/.test(code) && STATES.some(([c]) => c === code) && code !== company.state_code) {
                setBranches((bs) => bs.map((b) => (b.state_code === company.state_code && !b.gstin ? { ...b, state_code: code } : b)));
                setCompany({ ...company, gstin: g, state_code: code });
              } else setCompany({ ...company, gstin: g });
            }} placeholder="29AAGCS1234K1ZD" /></label>
            <label><span>State</span><StateSelect value={company.state_code} onChange={(v) => setCompany({ ...company, state_code: v })} /></label>
            <label className="wide"><span>Billing address</span><textarea rows={2} value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} placeholder="Plot 14, Peenya Industrial Area Phase 2, Bengaluru 560058" /></label>
          </div>
          <p className="estimator-note">Fluids sets your company up from its GSTIN. Not GST-registered? <Link href="/contact?interest=pricing-quote">Contact us</Link>.</p>
          <h3 className="estimator-heading">{trial ? "Your plant" : `Branches (${branches.length})`}</h3>
          {branches.map((b, i) => (
            <div className="estimator-inputs" key={i}>
              <label><span>Branch {i + 1} name</span><input value={b.name} onChange={(e) => setBranches(branches.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} placeholder={i === 0 ? "Peenya plant" : "Hosur depot"} /></label>
              <label><span>State</span><StateSelect value={b.state_code} onChange={(v) => setBranches(branches.map((x, j) => j === i ? { ...x, state_code: v } : x))} /></label>
              <label><span>Branch GSTIN (only if in another state)</span><input value={b.gstin} maxLength={15} onChange={(e) => setBranches(branches.map((x, j) => j === i ? { ...x, gstin: e.target.value.toUpperCase() } : x))} /></label>
            </div>
          ))}
          <h3 className="estimator-heading">Who we should talk to</h3>
          <div className="estimator-inputs">
            <label><span>Your name</span><input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} /></label>
            <label><span>Work email</span><input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@yourcompany.in" /></label>
            <label><span>Phone</span><input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+91 98450 12345" /></label>
          </div>
          <div className="hero-actions">
            {!trial && <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>}
            <button className="btn btn-primary" disabled={!companyOk || !company.gstin.trim() || busy} onClick={priceIt}>{busy ? "Checking…" : trial ? "Next: confirm" : "Next: check the price"}</button>
          </div>
        </>
      )}

      {step === 3 && quote && (
        <>
          <h3 className="estimator-heading">{trial ? "Your free trial" : "Your order"}</h3>
          {quote.trial ? (
            <p className="estimator-note">A {quote.trial_days}-day free trial of Fluids {quote.bundle.name} on our cloud, for one branch and up to {quote.user_count} users. No payment and no card. When it ends your data is kept read-only, and you can order a subscription to carry on with it.</p>
          ) : (
          <div className="price-table-wrap">
            <table className="price-table">
              <caption>{quote.bundle.name}, {quote.band.name} · {quote.tier === "dedicated" ? "dedicated database" : "our cloud"} · billed {quote.billing_cycle} · {quote.branch_count} branch{quote.branch_count === 1 ? "" : "es"} · {quote.user_count} users</caption>
              <tbody>
                {quote.lines.map((l, i) => <tr key={i}><td>{l.label}</td><td className="num">{money(l.amount)}</td></tr>)}
                {quote.discount && <tr><td>{quote.discount.label}</td><td className="num">−{money(quote.discount.amount)}</td></tr>}
                <tr><td><strong>Before GST</strong></td><td className="num"><strong>{money(quote.taxable_amount)}</strong></td></tr>
                {quote.tax_type === "IGST"
                  ? <tr><td>IGST {quote.gst_rate}%</td><td className="num">{money(quote.igst)}</td></tr>
                  : <tr><td>CGST + SGST {quote.gst_rate}%</td><td className="num">{money(quote.cgst + quote.sgst)}</td></tr>}
                {Number(quote.round_off || 0) !== 0 && <tr><td>Round off</td><td className="num">{money(quote.round_off)}</td></tr>}
                <tr><td><strong>Total to pay</strong></td><td className="num"><strong>{money(quote.total)}</strong></td></tr>
              </tbody>
            </table>
          </div>
          )}
          {!quote.trial && <p className="estimator-note">For {company.name}, {contact.email}. You pay by bank transfer or UPI after placing the order; we set your system up once the payment arrives.</p>}
          <div className="estimator-inputs">
            {!codeSent ? (
              <button className="btn btn-ghost" disabled={busy} onClick={sendCode}>{busy ? "Sending…" : `Send a code to ${contact.email}`}</button>
            ) : (
              <label><span>Code from your email</span><input inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} /></label>
            )}
          </div>
          <label className="order-agree">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            {trial ? "I confirm these details and want to start the free trial." : "I confirm these details and agree to pay the total shown for this order."}
          </label>
          <div className="hero-actions">
            <button className="btn btn-ghost" onClick={() => { setStep(2); setQuote(null); setCodeSent(false); setCode(""); }}>Back</button>
            <button className="btn btn-primary" disabled={!codeSent || code.length !== 6 || !agree || busy} onClick={place}>{busy ? (trial ? "Setting up your trial…" : "Placing the order…") : (trial ? "Start free trial" : "Place order")}</button>
          </div>
        </>
      )}
    </div>
  );
}
