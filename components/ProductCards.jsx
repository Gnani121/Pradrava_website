import Link from "next/link";
import { products } from "@/data/products";

/** Fluids and Accounts side by side. `list` picks which points to show. */
export default function ProductCards({ list = "points" }) {
  return (
    <div className="company-products">
      {products.map((p) => (
        <article key={p.id} className={`company-product ${p.id}`}>
          <p className="company-product-tag">{p.tag}</p>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <ul className="company-list">
            {p[list].map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <div className="section-cta-row">
            <Link href={p.trialHref} className="btn btn-primary">
              Try {p.title} free
            </Link>
            <Link href={p.href} className="btn btn-ghost">
              See what it does
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
