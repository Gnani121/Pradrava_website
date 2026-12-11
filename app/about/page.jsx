import Link from "next/link";
import ProductCards from "@/components/ProductCards";
import { beliefs, companyFacts } from "@/data/company";

export const metadata = {
  title: "About",
  description:
    "Pradrava Private Limited is a product company in Bengaluru. We design, build and support business software: Fluids for industrial gas plants and Accounts for any business.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container page-stack">
      <div className="section-head reveal">
        <h1>About Pradrava</h1>
        <p className="lead" style={{ marginTop: "1rem" }}>
          We are a product company in Bengaluru. We design, build and support the software that a
          business depends on every working day.
        </p>
      </div>

      <section className="company-about reveal">
        <div className="section-head">
          <h2>Why we build</h2>
        </div>
        <div className="company-about-text">
          <p>
            We started with industrial gas, where a mistake is more than an inconvenience. A
            cylinder past its test date must not leave. A certificate has to match the gas in the
            bottle. An invoice has to carry the right tax. Fluids came out of that.
          </p>
          <p>
            The same care belongs in the books. A plant that runs Fluids still needs accounts, and
            so does every other business. So we built Accounts: on its own for anyone, and joined
            to Fluids for those who run both.
          </p>
          <p>
            We would rather do two things well than twenty things roughly. When something is not
            ready we say so, and when you call, you reach someone who knows your setup.
          </p>
        </div>
      </section>

      <section className="section-block reveal">
        <div className="section-head">
          <h2>How we work</h2>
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
          <h2>What we make</h2>
        </div>
        <ProductCards />
      </section>

      <section className="section-block reveal">
        <div className="section-head">
          <h2>The company</h2>
        </div>
        <dl className="spec-list">
          {companyFacts.map((f) => (
            <div key={f.label} className="spec-row">
              <dt>{f.label}</dt>
              <dd>{f.href ? <a href={f.href}>{f.value}</a> : f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="section-cta-row">
          <Link href="/contact?interest=general-enquiry&source=about" className="btn btn-primary">Talk to us</Link>
          <Link href="/services" className="btn btn-ghost">How we set you up</Link>
        </div>
      </section>
    </div>
  );
}
