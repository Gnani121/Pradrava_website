import Link from "next/link";
import ProductCards from "@/components/ProductCards";

export const metadata = {
  title: "Free trial",
  description: "Try Fluids or Accounts free, with your own company. No payment and no card.",
  alternates: { canonical: "/trial" },
};

export default function TrialPage() {
  return (
    <div className="container page-stack">
      <div className="section-head">
        <h1>Try it free</h1>
        <p className="lead" style={{ marginTop: "1rem" }}>
          Pick the one you want to try. No payment, no card.
        </p>
      </div>
      <ProductCards list="trialPoints" />
      <p className="home-note">
        Only want a look? <Link href="/demo"><u>Open the Fluids demo</u></Link>, with sample data
        already in it.
      </p>
    </div>
  );
}
