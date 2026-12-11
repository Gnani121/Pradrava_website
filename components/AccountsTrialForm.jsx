"use client";

import { useState } from "react";
import Link from "next/link";

// Accounts has no self sign-up: a person sets the company up and sends the
// sign-in. So this is a request, sent through /api/contact, and says so.
const USING = ["Tally", "Zoho Books", "Spreadsheets", "Another package", "Nothing yet"];
const EMPTY = { name: "", email: "", company: "", phone: "", using: USING[0], note: "" };

export default function AccountsTrialForm() {
  const [f, setF] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  async function submit(event) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          interest: "accounts-trial",
          source: "accounts-trial",
          message: [`Company: ${f.company}`, `Phone: ${f.phone}`, `Uses today: ${f.using}`, f.note && `Note: ${f.note}`].filter(Boolean).join("\n"),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "We could not send your request. Please try again.");
      }
      setStatus("success");
    } catch (e) {
      setStatus("error");
      setError(e.message);
    }
  }

  if (status === "success") {
    return (
      <div className="contact-form-panel" role="status">
        <h2>Request received</h2>
        <p>
          Thank you. We will set up Accounts for {f.company} and write to {f.email}. In a hurry?
          Call <a href="tel:+919738388683"><u>+91 97383 88683</u></a>.
        </p>
        <div className="section-cta-row" style={{ marginTop: "1.2rem" }}>
          <Link href="/products/accounts" className="btn btn-ghost">See what Accounts does</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-panel">
      <h2>Ask for your trial</h2>
      <form onSubmit={submit} className="contact-form">
        <label><span>Your name *</span>
          <input className="field-input" autoComplete="name" required value={f.name} onChange={set("name")} /></label>
        <label><span>Work email *</span>
          <input className="field-input" type="email" autoComplete="email" required value={f.email} onChange={set("email")} placeholder="you@yourcompany.in" /></label>
        <label><span>Company name *</span>
          <input className="field-input" autoComplete="organization" required value={f.company} onChange={set("company")} /></label>
        <label><span>Phone *</span>
          <input className="field-input" type="tel" autoComplete="tel" required value={f.phone} onChange={set("phone")} placeholder="+91 98450 12345" /></label>
        <label><span>What you use today</span>
          <select className="field-input" value={f.using} onChange={set("using")}>
            {USING.map((u) => <option key={u}>{u}</option>)}
          </select></label>
        <label><span>Anything we should know (optional)</span>
          <textarea className="field-input" rows={3} value={f.note} onChange={set("note")} /></label>
        <div className="hero-actions" style={{ marginTop: "0.25rem" }}>
          <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Ask for my trial"}
          </button>
        </div>
        {status === "error" && <p className="contact-error" role="alert">{error}</p>}
      </form>
    </div>
  );
}
