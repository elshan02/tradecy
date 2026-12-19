"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./Navbar.css";

const SERVICE_LINKS = [
  { label: "Kitchen", href: "/services/kitchen" },
  { label: "Bathroom", href: "/services/bathroom" },
  { label: "Basement", href: "/services/basement" },
  { label: "Laundry", href: "/services/laundry" },
  { label: "Handyman", href: "/services/handyman" },
  { label: "Painting", href: "/services/painting" },
  { label: "Decks & Fences", href: "/services/decks-fences" },
  { label: "Full Home", href: "/services/full-home" },
  { label: "Commercial", href: "/services/commercial" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="site-header">
      <div className="navbar">
        <Link href="/" className="brand" onClick={closeAll}>
      <Image
        src="/tradecy-logo.png"
        alt="Tradecy Inc. — Home Renovations in London, Ontario"
        width={260}
        height={145}
        priority
        className="brand-logo"
      />
    </Link>

    {/* Desktop Centered Navigation */}
    <nav className="nav-links" aria-label="Main Navigation">
      <Link href="/">Home</Link>

      <div className="nav-dropdown">
        <Link href="/services" className="nav-dropdown-trigger">
          Services <span className="nav-arrow" aria-hidden="true">▾</span>
        </Link>
        <div className="nav-dropdown-menu">
          {SERVICE_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <Link href="/projects">Projects</Link>
      <Link href="/about">About</Link>
    </nav>

    {/* Mobile Hamburger Toggle Button */}
    <button
      type="button"
      className="mobile-menu-btn"
      aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={mobileOpen}
      onClick={() => setMobileOpen((prev) => !prev)}
    >
      {mobileOpen ? "✕" : "☰"}
    </button>
  </div>

  {/* Mobile Collapsible Drawer */}
  {mobileOpen && (
    <nav className="mobile-nav" aria-label="Mobile Navigation">
      <Link href="/" className="mobile-nav-link" onClick={closeAll}>
        Home
      </Link>

      <div className="mobile-services-group">
        <button
          type="button"
          className="mobile-services-toggle"
          aria-expanded={servicesOpen}
          onClick={() => setServicesOpen((prev) => !prev)}
        >
          <span>Services</span>
          <span
            className={`mobile-arrow ${servicesOpen ? "mobile-arrow-open" : ""}`}
            aria-hidden="true"
          >
            ▾
          </span>
        </button>

        {servicesOpen && (
          <div className="mobile-services-list">
            <Link
              href="/services"
              className="mobile-sublink"
              onClick={closeAll}
            >
              All Services
            </Link>
            {SERVICE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-sublink"
                onClick={closeAll}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      <Link href="/projects" className="mobile-nav-link" onClick={closeAll}>
        Projects
      </Link>
      <Link href="/about" className="mobile-nav-link" onClick={closeAll}>
        About
      </Link>

      <div className="mobile-nav-cta">
        <a
          href="tel:+12262245070"
          className="btn-primary"
          style={{ width: "100%" }}
        >
          Call 226-224-5070
        </a>
      </div>
    </nav>
  )}
</header>
  );
}