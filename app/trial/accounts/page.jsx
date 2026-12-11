import AccountsTrialForm from "@/components/AccountsTrialForm";

export const metadata = {
  title: "Free trial of Accounts",
  description: "Ask for a free trial of Pradrava Accounts. We set up your company's books and email your sign-in. No payment and no card.",
  alternates: { canonical: "/trial/accounts" },
};

export default function AccountsTrialPage() {
  return (
    <div className="container page-stack">
      <div className="product-page-hero accounting-hero">
        <h1 className="hero-title">Try Accounts with your own company</h1>
        <p className="hero-subtitle">Tell us a little about your business. We set up your books and email your sign-in. No payment, no card.</p>
      </div>
      <AccountsTrialForm />
    </div>
  );
}
