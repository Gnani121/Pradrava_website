import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link href="/" className="brand-mark" aria-label="Pradrava home">
            <span className="brand-logo">P</span>
            Pradrava<span className="dot">.</span>
          </Link>
          <p>
            A product company in Bengaluru. We make Fluids for industrial gas plants, and Accounts
            for the books of any business.
          </p>
        </div>

        <div className="footer-col">
          <h4>Products</h4>
          <Link href="/products/fluids">Fluids</Link>
          <Link href="/products/accounts">Accounts</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/trial">Free trial</Link>
          <Link href="/demo">Fluids demo</Link>
          <Link href="/sign-in">Sign in</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/showcase">Posters</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Get in touch</h4>
          <a href="tel:+919738388683">+91 97383 88683</a>
          <a href="mailto:info@pradrava.com">info@pradrava.com</a>
          <p style={{ marginTop: "0.6rem" }}>Pradrava Private Limited</p>
          <p>4th Floor, Om Chambers, Indiranagar, Bengaluru, Karnataka 560038</p>
        </div>
      </div>

      <div className="container footer-row">
        <p>© {new Date().getFullYear()} Pradrava Private Limited. All rights reserved.</p>
        <p>Made in Bengaluru.</p>
      </div>
    </footer>
  );
}
