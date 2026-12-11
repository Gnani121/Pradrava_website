import Link from "next/link";
import { products } from "@/data/products";

// The homepage hero is about the company. Each product has its own page for the
// detail; here they are one line each.
export default function Hero() {
  return (
    <section className="hero reveal">
      <div className="hero-orb hero-orb-left" aria-hidden="true" />
      <div className="hero-orb hero-orb-right" aria-hidden="true" />

      <div className="hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            Software that keeps <span className="grad-text">businesses running</span>
          </h1>
          <p className="hero-subtitle">
            Pradrava is a product company in Bengaluru. We build Fluids for industrial gas plants,
            and Accounts for the books of any business. Use one, or connect the two.
          </p>
          <div className="hero-actions">
            <Link href="/trial" className="btn btn-primary">
              Start a free trial
            </Link>
            <Link href="/about" className="btn btn-ghost">
              About Pradrava
            </Link>
          </div>
        </div>

        <nav className="hero-products" aria-label="Our products">
          {products.map((p) => (
            <Link key={p.id} href={p.href} className={`hero-product ${p.id}`}>
              <small>{p.tag}</small>
              <strong>{p.title}</strong>
              <span>{p.line}</span>
            </Link>
          ))}
          <p>Both are live, and both are free to try.</p>
        </nav>
      </div>
    </section>
  );
}
