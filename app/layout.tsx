import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import MobileStickyBar from "@/components/MobileStickyBar";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tradecy.ca"),
  title: {
    default: "London Ontario Home Renovations & General Contractor | Tradecy Inc.",
    template: "%s | Tradecy Inc. — London, ON",
  },
  description:
    "Full-service home renovations in London, Ontario. Custom kitchens, bathrooms, basements, painting, decks, and commercial remodeling by Tradecy Inc. Call 226-224-5070.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://tradecy.ca",
    siteName: "Tradecy Inc.",
    title: "London Ontario Home Renovations & General Contractor | Tradecy Inc.",
    description:
      "Custom kitchens, bathrooms, finished basements, laundry rooms, painting, handyman services, and decks in London, Ontario. Call 226-224-5070 for a free quote.",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Tradecy Inc. — Home Renovations in London, Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "London Ontario Home Renovations | Tradecy Inc.",
    description:
      "Custom kitchens, bathrooms, finished basements, painting, handyman, and decks in London, Ontario.",
    images: ["/hero-bg.jpg"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://tradecy.ca/#organization",
  name: "Tradecy Inc.",
  alternateName: "Tradecy Design • Build • Renovate",
  description:
    "Architectural design-build home renovation and general contracting company serving London, Ontario and surrounding communities since 2010.",
  url: "https://tradecy.ca",
  logo: "https://tradecy.ca/tradecy-logo.png",
  image: "https://tradecy.ca/hero-bg.jpg",
  telephone: "+1-226-224-5070",
  email: "tradecycanada@gmail.com",
  foundingDate: "2010",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2491 Tokala Trail",
    addressLocality: "London",
    addressRegion: "ON",
    postalCode: "N6G 0X1",
    addressCountry: "CA",
  },
  areaServed: [
    "London, Ontario",
    "Byron",
    "Masonville",
    "Oakridge",
    "Wortley Village",
    "Hyde Park",
    "St. Thomas",
  ],
  sameAs: [
    "https://www.instagram.com/londonrenovations.tradecy/",
    "https://www.facebook.com/people/Tradecy-Design-and-Build-Handyman-Services/61577970082390/",
    "https://ca.nextdoor.com/pages/tradecy-design-build-handyman-services-london-ontario/",
    "https://helpy.ca/listing/tradecy-basement-renovations-london-on/",
    "https://www.homestars.com/profile/tradecy-inc",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="site-wrapper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />

        {/* Top Announcement Banner */}
          <div
            className="top-bar"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <svg
                width="20"
                height="12"
                viewBox="0 0 24 12"
                aria-label="Canadian Flag"
                role="img"
                style={{ borderRadius: "2px", flexShrink: 0 }}
              >
                <rect width="24" height="12" fill="#ffffff" />
                <rect width="6" height="12" fill="#d80621" />
                <rect x="18" width="6" height="12" fill="#d80621" />
                <path
                  d="M12 1.6l.85 2.4 1.35-.6-.45 1.85 1.65-.4-.55 1.05 1.15.45-1.55 1.35.3.7-2.25-.25v2.25h-1V8.15l-2.25.25.3-.7L8 6.35l1.15-.45-.55-1.05 1.65.4-.45-1.85 1.35.6L12 1.6z"
                  fill="#d80621"
                />
              </svg>
              <span>Proudly Canadian Owned &amp; Operated</span>
            </span>
          </div>

        {/* Sticky Navigation Header */}
        <Navbar />

        {/* Main Page Content */}
        <main className="main-content">{children}</main>

        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-grid">
            <div>
              <p
                style={{
                  fontSize: "1.45rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: "#ffffff",
                  lineHeight: 1.1,
                }}
              >
                TRADECY <span className="brand-accent">INC.</span>
              </p>
              <p
                style={{
                  marginTop: "6px",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--accent-light)",
                }}
              >
                Design • Build • Renovate
              </p>
              <p
                style={{
                  marginTop: "14px",
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  color: "#a8b3cf",
                  maxWidth: "280px",
                }}
              >
                Architectural design-build home renovations serving London, Ontario and
                surrounding communities since 2010.
              </p>

              {/* Social Media & Local Profile Icons */}
              <div className="footer-socials" aria-label="Tradecy Inc. Social Media">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/londonrenovations.tradecy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tradecy Inc. on Instagram"
                  title="Instagram"
                  className="social-icon-link"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/people/Tradecy-Design-and-Build-Handyman-Services/61577970082390/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tradecy Inc. on Facebook"
                  title="Facebook"
                  className="social-icon-link"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>

                {/* Nextdoor */}
                <a
                  href="https://ca.nextdoor.com/pages/tradecy-design-build-handyman-services-london-ontario/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tradecy Inc. on Nextdoor"
                  title="Nextdoor"
                  className="social-icon-link"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 3L2 10.5l1.6 2.1 1.4-1.05V20h5v-5.2c0-1.1.9-2 2-2s2 .9 2 2V20h5v-8.45l1.4 1.05 1.6-2.1L12 3z" />
                  </svg>
                </a>

                {/* Helpy */}
                <a
                  href="https://helpy.ca/listing/tradecy-basement-renovations-london-on/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tradecy Inc. on Helpy"
                  title="Helpy"
                  className="social-icon-link social-icon-pill"
                >
                  <span>Helpy</span>
                </a>
              </div>
            </div>
            <div>
              <h2 className="footer-heading">Services</h2>
              <ul className="footer-list">
                <li><Link href="/services/kitchen">Kitchen Renovations</Link></li>
                <li><Link href="/services/bathroom">Bathroom Renovations</Link></li>
                <li><Link href="/services/basement">Basement Renovations</Link></li>
                <li><Link href="/services/laundry">Laundry Renovations</Link></li>
                <li><Link href="/services/handyman">Handyman Services</Link></li>
                {/* <li><Link href="/services/residential">Full Home Renovations</Link></li> */}
                {/* <li><Link href="/services/commercial">Commercial Renovations</Link></li> */}
                <li><Link href="/services/painting">Painting</Link></li>
                <li><Link href="/services/decks-fences">Decks & Fences</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Contact Tradecy Inc.</h2>
              <ul className="footer-list">
                <li>2491 Tokala Trail, London, ON N6G 0X1</li>
                <li><a href="tel:+12262245070">226-224-5070</a></li>
                <li><a href="mailto:tradecycanada@gmail.com">tradecycanada@gmail.com</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            © 2026 Tradecy Inc. All rights reserved. London, Ontario.{" "}
            <span aria-hidden="true">•</span>{" "}
            <Link
              href="/privacy-policy"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Privacy Policy
              </Link>
          </div>
        </footer>

        {/* Mobile Sticky Bar */}
        <MobileStickyBar />
      </body>
    </html>
  );
}