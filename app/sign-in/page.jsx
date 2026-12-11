import { products } from "@/data/products";

export const metadata = {
  title: "Sign in",
  description: "Sign in to Fluids or Accounts.",
  alternates: { canonical: "/sign-in" },
  robots: { index: false, follow: true },
};

export default function SignInPage() {
  return (
    <div className="container page-stack">
      <div className="section-head">
        <h1>Sign in</h1>
        <p className="lead" style={{ marginTop: "1rem" }}>Which one are you opening?</p>
      </div>
      <div className="company-products">
        {products.map((p) => (
          <a key={p.id} href={p.appUrl} className={`company-product ${p.id}`}>
            <p className="company-product-tag">{p.tag}</p>
            <h3>{p.title}</h3>
            <p>{p.appUrl.replace("https://", "")}</p>
            <span className="inline-cta">Sign in to {p.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
