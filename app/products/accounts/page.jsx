import Link from "next/link";
import OwnerPage from "@/components/OwnerPage";
import { accountsPage } from "@/data/accountsPage";

export const metadata = {
  title: "Accounts | Accounting Software for Indian Businesses",
  description:
    "Pradrava Accounts keeps the books of your business: invoices, bills, banking, GST, TDS, payroll and financial statements, ready for your CA. Live now, with a free trial.",
  keywords: [
    "accounting software India",
    "GST accounting software",
    "GSTR-2B reconciliation software",
    "payroll and accounting software India",
    "move from Tally",
    "Pradrava Accounts",
  ],
  alternates: { canonical: "/products/accounts" },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Pradrava Accounts",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Accounting software",
    operatingSystem: "Web",
    url: "https://pradrava.com/products/accounts",
    description: "Accounting software for Indian businesses: invoices, bills, banking, GST, TDS, payroll and financial statements.",
    brand: { "@type": "Brand", name: "Pradrava" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: accountsPage.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const nav = (
  <p className="crumb">
    <Link href="/products">Products</Link>
    <span>/</span>
    <Link href="/products/accounts">Accounts</Link>
  </p>
);

export default function AccountsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <OwnerPage
        page={accountsPage}
        nav={nav}
        primary={{ href: "/trial/accounts", label: "Try Accounts free" }}
        secondary={{ href: "/contact?interest=accounts&source=accounts-page", label: "Talk to us" }}
      />
    </>
  );
}
