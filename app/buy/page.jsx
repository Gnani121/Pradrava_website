import OrderForm from "@/components/OrderForm";
import { getPricingBook } from "@/lib/catalog";

export const revalidate = 300;

export const metadata = {
  title: "Order Fluids online",
  description: "Order a Fluids subscription for your gas plant online: choose your bundle and size, see the exact price with GST, and pay by bank transfer or UPI.",
  alternates: { canonical: "/buy" },
  robots: { index: true, follow: true },
};

export default async function BuyPage({ searchParams }) {
  const book = await getPricingBook();
  const sp = (await searchParams) || {};
  return (
    <div className="container page-stack">
      <div className="product-page-hero fluids-hero">
        <p className="eyebrow">Order online</p>
        <h1 className="hero-title">Order Fluids for your plant</h1>
        <p className="hero-subtitle">Choose what you need, see the exact price with GST, and confirm with a code sent to your email. You pay by bank transfer or UPI; we set you up as soon as it arrives.</p>
      </div>
      <div className="section-block">
        <OrderForm book={book} initial={{ bundle: sp.bundle, band: sp.band, tier: sp.tier }} />
      </div>
    </div>
  );
}
