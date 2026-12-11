"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/products/fluids", label: "Fluids" },
  { href: "/products/accounts", label: "Accounts" },
  { href: "/pricing", label: "Pricing" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  // The page the mobile menu was opened on: moving to another page closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  return (
    <header className="top-nav">
      <nav className="container nav-row" aria-label="Main">
        <Link href="/" className="brand-mark" aria-label="Pradrava home" onClick={close}>
          <span className="brand-logo">P</span>
          Pradrava<span className="dot">.</span>
        </Link>

        <div className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              aria-current={pathname === l.href ? "page" : undefined}
              onClick={close}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/sign-in" className="nav-link nav-cta-mobile" onClick={close}>
            Sign in
          </Link>
          <Link href="/trial" className="btn btn-primary nav-cta-mobile" onClick={close}>
            Start a free trial
          </Link>
        </div>

        <div className="nav-actions">
          <Link href="/sign-in" className="nav-link nav-cta-desktop">
            Sign in
          </Link>
          <Link href="/trial" className="btn btn-primary btn-sm nav-cta-desktop">
            Free trial
          </Link>
          <button
            type="button"
            className={`nav-toggle${open ? " open" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
