import Link from "next/link";
import ProductCards from "@/components/ProductCards";
import { ownerPages } from "@/data/ownerPages";
import { accountsPage } from "@/data/accountsPage";

const inside = [
  { title: "Inside Fluids", items: ownerPages.overview.areas.items },
  { title: "Inside Accounts", items: accountsPage.areas.items },
];

export const metadata = {
  title: "Products",
  description:
    "Pradrava makes two products: Fluids, which runs industrial gas plants, and Accounts, which keeps the books of any business. Both are live, and they work together.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="container page-stack">
      <div className="section-head reveal">
        <h1>Our products</h1>
        <p className="lead" style={{ marginTop: "1rem" }}>
          Fluids runs an industrial gas plant. Accounts keeps the books of any business. Each stands
          on its own, and they connect if you need both.
        </p>
      </div>

      <div className="reveal"><ProductCards /></div>

      {inside.map((s) => (
        <section key={s.title} className="section-block reveal">
          <div className="section-head"><h2>{s.title}</h2></div>
          <div className="home-plants">
            {s.items.map((p) => (
              <article key={p.title} className="home-plant">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.href && <Link href={p.href} className="inline-cta">See how</Link>}
              </article>
            ))}
          </div>
        </section>
      ))}

      <div className="momentum-panel reveal">
        <h3>Not sure which you need?</h3>
        <p>Tell us how your business runs and we will tell you honestly, including what to leave out.</p>
        <div className="hero-actions">
          <Link href="/contact?interest=general-enquiry&source=products" className="btn btn-primary">Talk to us</Link>
          <Link href="/trial" className="btn btn-ghost">Start a free trial</Link>
        </div>
      </div>
    </div>
  );
}
