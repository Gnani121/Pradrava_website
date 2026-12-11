import Link from "next/link";
import Hero from "@/components/Hero";
import ProductCards from "@/components/ProductCards";
import { beliefs } from "@/data/company";

export const metadata = {
  title: { absolute: "Pradrava | Business Software Made in Bengaluru" },
  description:
    "Pradrava is a product company in Bengaluru. We build Fluids, which runs industrial gas plants, and Accounts, which keeps the books of any business. Both are live and free to try.",
  alternates: { canonical: "/" },
};

// The company first, then the two products. Product detail lives on the product
// pages, so nothing here needs a gas plant to make sense.

const together = [
  { title: "Work happens in Fluids", desc: "Gas is sold, filled, tested and delivered, and the invoice is raised." },
  { title: "The papers cross over", desc: "Invoices, supplier bills and payments travel to Accounts with their GST." },
  { title: "Accounts checks them", desc: "If the tax does not add up, the document is held, not booked." },
  { title: "The books are ready", desc: "Your accountant starts from finished entries, not a pile of paper." },
];

const start = [
  { title: "Tell us how you work", desc: "Your branches, your people and the job that takes too long." },
  { title: "Try it yourself", desc: "A free trial on your own company, not a slide show." },
  { title: "We move you in", desc: "Your customers, items and balances come across with our help." },
  { title: "We stay close", desc: "Every desk is trained, and you have a person to call." },
];

export default function HomePage() {
  return (
    <div className="container page-stack">
      <Hero />

      <section className="company-about reveal">
        <div className="section-head">
          <h2>We make a few things, and make them properly</h2>
        </div>
        <div className="company-about-text">
          <p>
            Plenty of good businesses still run on registers, spreadsheets and phone calls. The
            same order is typed four times, and the owner still has to ask where it is.
          </p>
          <p>
            Pradrava exists to fix that. We sit with the people who do the work, learn how it
            really happens, and build software they can trust to get it right: the tax, the stock,
            the safety check and the money.
          </p>
          <Link href="/about" className="inline-cta">More about us</Link>
        </div>
      </section>

      <section className="section-block reveal">
        <div className="section-head">
          <h2>Two products, both live</h2>
        </div>
        <ProductCards />
      </section>

      <section className="section-block home-tint reveal">
        <div className="section-head">
          <h2>Better together</h2>
          <p className="lead" style={{ marginTop: "0.9rem" }}>
            A gas plant can run Fluids and Accounts as one. What the plant does reaches the books
            without anyone typing it again.
          </p>
        </div>
        <ol className="home-rail">
          {together.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
        <p className="home-note">The connection between the two comes with a paid plan.</p>
      </section>

      <section className="section-block reveal">
        <div className="section-head">
          <h2>What you can expect from us</h2>
        </div>
        <div className="home-plants">
          {beliefs.map((b) => (
            <article key={b.title} className="home-plant">
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block reveal">
        <div className="section-head">
          <h2>Getting started</h2>
        </div>
        <div className="home-steps">
          {start.map((s) => (
            <div key={s.title} className="home-step">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="momentum-panel reveal">
        <h3>Start with the problem that bothers you most</h3>
        <p>Try it yourself, or tell us about it and we will show you how we would handle it.</p>
        <div className="hero-actions">
          <Link href="/trial" className="btn btn-primary">
            Start a free trial
          </Link>
          <Link href="/contact?interest=general-enquiry&source=home" className="btn btn-ghost">
            Talk to us
          </Link>
        </div>
      </section>
    </div>
  );
}
