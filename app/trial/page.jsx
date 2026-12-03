import OrderForm from "@/components/OrderForm";
import { getPricingBook } from "@/lib/catalog";

export const revalidate = 300;

export const metadata = {
  title: "Free trial of Fluids",
  description: "Start a free 14-day trial of Fluids for your gas plant: set up in a minute on our cloud, with your company email.",
  alternates: { canonical: "/trial" },
};

export default async function TrialPage() {
  const book = await getPricingBook();
  return (
    <div className="container page-stack">
      <div className="product-page-hero fluids-hero">
        <p className="eyebrow">Free trial</p>
        <h1 className="hero-title">Try Fluids on your own plant, free for 14 days</h1>
        <p className="hero-subtitle">Your own Fluids, set up in about a minute: one branch, up to 3 users, on our cloud. Use your company email; we send a code to confirm it. No payment, no card.</p>
      </div>
      <div className="section-block">
        <OrderForm book={book} trial={{ days: 14, users: 3 }} />
      </div>
    </div>
  );
}
