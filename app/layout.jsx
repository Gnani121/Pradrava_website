import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Pradrava | Business Software Made in Bengaluru",
    template: "%s | Pradrava",
  },
  description:
      "Pradrava is a product company in Bengaluru. We build Fluids for industrial gas plants and Accounts for the books of any business.",
  applicationName: "Pradrava",
  metadataBase: new URL("https://pradrava.com"),
  keywords: [
    "gas cylinder management software",
    "gas cylinder tracking software",
    "cylinder tracking software India",
    "industrial gas plant software",
    "gas plant ERP India",
    "gas filling plant software",
    "oxygen plant software",
    "gas cylinder billing software",
    "GST billing software for gas cylinders",
    "cylinder rental management software",
    "gas cylinder inventory software",
    "medical gas cylinder software",
    "cylinder management software for gas agency",
    "gas distribution software",
    "LIMS for industrial gas",
    "accounting software India",
    "GST accounting software",
    "Fluids",
    "Pradrava Accounts",
    "Pradrava",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
  // No title or description here: each page is shared under its own.
  openGraph: {
    siteName: "Pradrava",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pradrava",
  legalName: "Pradrava Private Limited",
  url: "https://pradrava.com",
  logo: "https://pradrava.com/favicon.svg",
  description: "Pradrava is a product company in Bengaluru. We build Fluids for industrial gas plants and Accounts for the books of any business.",
  sameAs: ["https://www.linkedin.com/company/pradrava"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "4th Floor, Om Chambers, Indiranagar",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560038",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-97383-88683",
    email: "info@pradrava.com",
    contactType: "sales",
    areaServed: "IN",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Pradrava",
  url: "https://pradrava.com",
  inLanguage: "en",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="site-shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Navbar />
        <main className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
