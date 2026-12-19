import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Full Home Renovations in London, Ontario",
  description:
    "Complete full home renovations in London, ON by Tradecy Inc. Open-concept layouts, flooring, trim & doors, drywall, painting, and turnkey multi-room remodeling.",
  alternates: {
    canonical: "/services/full-home",
  },
};

const FULL_HOME_SERVICES = [
  {
    title: "Open-Concept & Structural Layouts",
    description:
      "Wall removals, engineered beam installations, main-floor reconfigurations, framing, drywall, and smooth ceiling finishes built to Ontario Building Code.",
  },
  {
    title: "Flooring, Stairs & Railings",
    description:
      "Hardwood, engineered wood, luxury vinyl plank (LVP), and tile installation throughout your home, plus staircase refinishing and modern railings.",
  },
  {
    title: "Trim, Doors & Custom Millwork",
    description:
      "New interior doors and hardware, crisp baseboards, window and door casings, crown moulding, feature walls, and built-in mudroom or closet storage.",
  },
  {
    title: "Coordinated Kitchen, Bath & Basement",
    description:
      "Seamless multi-room renovations tying together your kitchen, bathrooms, laundry room, and basement under one cohesive design and schedule.",
  },
  {
    title: "Lighting, Electrical & Plumbing Rough-Ins",
    description:
      "Licensed trade coordination for pot lights, modern fixtures, updated electrical layouts, and plumbing relocations handled cleanly in sequence.",
  },
  {
    title: "Full Interior Painting & Final Finishes",
    description:
      "Thorough drywall prep, priming, and durable low-VOC paint across walls, ceilings, trim, and doors so every room feels brand new.",
  },
];

const FULL_HOME_STEPS = [
  {
    step: "01",
    title: "On-Site Walkthrough & Scope",
    text: "We tour your London home, review your layout goals and priorities, and discuss structural, finish, and budget options.",
  },
  {
    step: "02",
    title: "Clear Written Quote & Schedule",
    text: "You receive a transparent, itemized proposal covering trades, materials, permits, and a realistic room-by-room timeline.",
  },
  {
    step: "03",
    title: "Turnkey Build & Final Walkthrough",
    text: "Our team manages every trade, keeps your job site clean and protected, and walks every room with you before final handover.",
  },
];

const FullHomeSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Full Home Renovations in London, Ontario",
  serviceType: "Full Home Renovation & General Contracting",
  provider: {
    "@type": "HomeAndConstructionBusiness",
    name: "Tradecy Inc.",
    telephone: "+1-226-224-5070",
    url: "https://tradecy.ca",
  },
  areaServed: {
    "@type": "City",
    name: "London, Ontario",
  },
  description:
    "Complete full home renovations in London, Ontario including open-concept wall removals, flooring, trim carpentry, multi-room remodeling, and turnkey project management.",
};

export default function FullHomePage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FullHomeSchemaJsonLd),
        }}
      />

      <div className="container">
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Whole-Home Remodeling — London, ON</span>
          <h1 className="page-title">
            Full Home Renovations in London, Ontario
          </h1>
          <p className="lead-text">
            Modernizing an older home or reimagining your entire main floor?
            Tradecy Inc. manages complete residential renovations across London,
            Ontario—from structural framing and flooring to trim, lighting, and
            full-home finishes with one accountable team.
          </p>
          <div className="button-group">
            <Link href="/#free-estimate" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href="tel:+12262245070" className="btn-outline">
              Call 226-224-5070
            </a>
          </div>
        </header>

        {/* What We Handle */}
        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Full Home Renovation Services</h2>
          <div className="grid-3">
            {FULL_HOME_SERVICES.map((item) => (
              <div key={item.title} className="card">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">How It Works</h2>
          <div className="grid-3">
            {FULL_HOME_STEPS.map((item) => (
              <div key={item.step} className="card">
                <div>
                  <span className="service-num">{item.step}</span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning a Full Home Renovation in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a free on-site estimate.
            </p>
          </div>
          <Link href="/#free-estimate" className="btn-primary">
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}