import { Suspense } from "react";
import Link from "next/link";

import GoogleReviews from "@/components/GoogleReviews";
import QuoteForm from "@/components/QuoteForm";
import HomeFaq from "@/components/HomeFaq";

const SERVICES = [
  {
    num: "01",
    title: "Kitchen Renovations",
    href: "/services/kitchen",
    description:
      "Open-concept kitchen remodeling, custom cabinetry, quartz countertops, islands, and tile backsplashes.",
  },
  {
    num: "02",
    title: "Bathroom Renovations",
    href: "/services/bathroom",
    description:
      "Custom walk-in glass showers, waterproof tiling, freestanding tubs, heated floors, and modern vanities.",
  },
  {
    num: "03",
    title: "Basement Renovations",
    href: "/services/basement",
    description:
      "Finished family rec rooms, extra bedrooms, 3-piece bathrooms, wet bars, and code-compliant suites.",
  },
  {
    num: "04",
    title: "Laundry Room Renovations",
    href: "/services/laundry",
    description:
      "Custom storage cabinetry, folding counters, utility sinks, waterproof flooring, and mudroom built-ins.",
  },
  {
    num: "05",
    title: "Handyman Services",
    href: "/services/handyman",
    description:
      "Drywall repairs, baseboards and trim, door framing, TV mounting, fixtures, and general home repairs.",
  },
  {
    num: "06",
    title: "Interior & Exterior Painting",
    href: "/services/painting",
    description:
      "Meticulous drywall prep, wall and ceiling painting, trim spraying, cabinet refinishing, and staining.",
  },
  {
    num: "07",
    title: "Decks & Fences",
    href: "/services/decks-fences",
    description:
      "Pressure-treated, cedar, and composite decks, pergolas, porch rebuilds, and privacy fences.",
  },
  {
    num: "08",
    title: "Full Home Renovations",
    href: "/services/full-home",
    description:
      "Complete interior remodeling from open-concept layouts and structural framing to flooring, trim, and full-home finishes.",
  },
  {
    num: "09",
    title: "Commercial",
    href: "/services/commercial",
    description:
      "On-schedule office build-outs, retail refreshes, clinics, and landlord tenant improvements built for heavy daily use.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Design & Transparent Quote",
    text: "We walk your space, listen to how you live, and map out a clear, detailed written scope with zero hidden fees.",
  },
  {
    step: "02",
    title: "Clean, Precise Build",
    text: "Led by an Architectural Technologist with 15+ years in construction, we protect your floors and execute every detail properly.",
  },
  {
    step: "03",
    title: "Final Walkthrough",
    text: "We leave every job site spotless and review every finish with you so your renovated space works effortlessly every day.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Bright Architectural Hero with Red-Header Quote Card */}
      <section className="hero-modern">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">
              ★ 4.9 Rated on Google • London, Ontario
            </span>
            <h1 className="hero-title">
              Home Renovations &amp; General Contracting in{" "}
              <span className="text-red">London, Ontario</span>
            </h1>
            <p className="hero-subtitle">
              Tradecy Inc. designs, builds, and renovates custom kitchens,
              bathrooms, finished basements, laundry rooms, decks, full homes,
              and commercial spaces built to last.
            </p>

            <ul className="hero-checklist">
              <li>Architectural Technologist led — hands-on since 2010</li>
              <li>Clear communication, written quotes &amp; spotless job sites</li>
              <li>Serving Byron, Masonville, Oakridge, Hyde Park &amp; St. Thomas</li>
            </ul>

            <div className="button-group">
              <a href="tel:+12262245070" className="btn-primary">
                Call 226-224-5070
              </a>
              <Link href="/projects" className="btn-outline">
                View Our Projects
              </Link>
            </div>
          </div>

          <div id="free-estimate" className="hero-form-card">
            <div className="hero-form-header">
              <h2 className="hero-form-title">Get a Free Renovation Quote</h2>
              <p className="hero-form-subtitle">
                Fast response across London, ON &amp; surrounding areas.
              </p>
            </div>
            <div className="hero-form-body">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Bold Red Trust Ribbon */}
      <section className="red-trust-strip" aria-label="Company Highlights">
        <div className="container trust-strip-grid">
          <div className="trust-stat">
            <strong>4.9 ★</strong>
            <span>Verified Google Rating</span>
          </div>
          <div className="trust-stat">
            <strong>Since 2010</strong>
            <span>Renovation Experience</span>
          </div>
          <div className="trust-stat">
            <strong>Design • Build • Renovate</strong>
            <span>Architectural Expertise</span>
          </div>
          <div className="trust-stat">
            <strong>London, ON</strong>
            <span>Locally Owned &amp; Operated</span>
          </div>
        </div>
      </section>

      {/* Numbered Services Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">What We Build</span>
              <h2 className="section-title">
                Our Renovation Services in London, ON
              </h2>
            </div>
            <Link href="/services" className="btn-outline-sm">
              View All Services →
            </Link>
          </div>

          <div className="grid-3">
            {SERVICES.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="service-card"
              >
                <div className="service-card-body">
                  <span className="service-num">{service.num}</span>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.description}</p>
                </div>
                <div className="service-card-footer">
                  <span>Explore Service</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Navy Mission + 3-Step Process Band */}
      <section className="process-band">
        <div className="container process-grid">
          <div>
            <span className="eyebrow" style={{ color: "#fca5a5" }}>
              Why Tradecy Inc.
            </span>
            <h2 className="section-title" style={{ color: "#ffffff" }}>
              Built Around How You Live Every Day
            </h2>
            <p className="lead-text" style={{ color: "#cbd5e1" }}>
              Led by Asir and Cansu, Tradecy Design • Build • Renovate combines
              technical architectural knowledge with a friendly, client-first
              process across London, Ontario.
            </p>
            <div className="button-group">
              <Link href="/about" className="btn-primary">
                Meet Our Team
              </Link>
            </div>
          </div>

          <div className="process-steps">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-step-card">
                <span className="process-step-badge">{item.step}</span>
                <div>
                  <h3 className="process-step-title">{item.title}</h3>
                  <p className="process-step-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Imported Google Reviews */}
      <section id="google-reviews" className="section">
        <div className="container">
          <span className="eyebrow">Client Feedback</span>
          <h2 className="section-title">Read Our Rave Reviews</h2>
          <Suspense
            fallback={
              <div className="reviews-placeholder">
                Loading Google reviews...
              </div>
            }
          >
            <GoogleReviews />
          </Suspense>
        </div>
      </section>

      {/* FAQ Accordion */}
      <HomeFaq />
    </div>
  );
}