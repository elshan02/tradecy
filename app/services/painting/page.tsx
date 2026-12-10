import type { Metadata } from "next";
import Link from "next/link";
import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";

export const metadata: Metadata = {
  title: "Interior & Exterior Painting Services in London, Ontario",
  description:
    "Professional interior and exterior house painting in London, ON by Tradecy Inc. Walls, ceilings, trim, kitchen cabinets, garage doors, drywall prep, and exterior staining.",
  alternates: {
    canonical: "/services/painting",
  },
};

const PAINTING_SERVICES = [
  {
    title: "Interior Walls & Ceilings",
    description:
      "Smooth, even coverage for living rooms, bedrooms, hallways, stairwells, and smooth ceilings using low-VOC, washable paints.",
  },
  {
    title: "Trim, Doors & Baseboards",
    description:
      "Crisp, durable semi-gloss finishes on interior doors, window casings, crown moulding, wainscoting, and baseboards.",
  },
  {
    title: "Exterior & Garage Door Painting",
    description:
      "Weather-resistant exterior coatings for garage doors, front entry doors, siding, soffits, fascia, and exterior trim built for Ontario winters.",
  },
  {
    title: "Drywall Patching & Surface Prep",
    description:
      "Every job starts with patching nail pops, repairing drywall holes or water stains, caulking trim gaps, sanding smooth, and spot-priming.",
  },
  {
    title: "Cabinet Painting & Refinishing",
    description:
      "Refresh dated kitchen or bathroom cabinetry with thorough degreasing, sanding, bonding primer, and smooth factory-style finish coats.",
  },
  {
    title: "Deck & Fence Staining",
    description:
      "Pressure washing, brightening, and applying penetrating exterior stains or sealers to protect wood decks, porches, and privacy fences.",
  },
];

const PREP_STEPS = [
  {
    step: "01",
    title: "Full Floor & Furniture Protection",
    text: "We cover floors with clean drop cloths, mask trim and fixtures, and protect your furniture before opening a single can of paint.",
  },
  {
    step: "02",
    title: "Thorough Patching & Priming",
    text: "We fill nail holes, repair drywall seams, sand rough spots, caulk baseboards, and prime stains so the finish looks seamless.",
  },
  {
    step: "03",
    title: "Crisp Cut Lines & Two Coats",
    text: "We apply two even finish coats with razor-sharp cut lines around ceilings and trim, then do a full clean-up and walkthrough.",
  },
];

const paintingReviews: ManualReview[] = [
  {
    author: "Michael Carter",
    date: "Google Review",
    rating: 5,
    text: "Tradecy did an excellent job painting my garage door. Very professional and reliable team. I’ll definitely call them again for future projects.",
  },
];

const PaintingSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Interior & Exterior Painting Services in London, Ontario",
  serviceType: "Interior & Exterior House Painting",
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
    "Professional interior and exterior painting services in London, Ontario including walls, ceilings, trim, doors, garage doors, drywall prep, and deck staining.",
};

export default function PaintingPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PaintingSchemaJsonLd),
        }}
      />

      <div className="container">
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Interior &amp; Exterior Painting — London, ON</span>
          <h1 className="page-title">
            Interior &amp; Exterior Painting Services in London, Ontario
          </h1>
          <p className="lead-text">
            A lasting paint job starts with proper surface preparation. Tradecy
            Inc. provides clean, detail-oriented interior and exterior painting
            across London, Ontario—from drywall patching and crisp interior trim
            to garage doors, siding, and exterior wood staining.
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

        {/* What We Paint (High-SEO Replacement for Empty Gallery) */}
        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">What We Paint</h2>
          <div className="grid-3">
            {PAINTING_SERVICES.map((item) => (
              <div key={item.title} className="card">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Prep & Finish Standards */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">Our Prep &amp; Painting Process</h2>
          <div className="grid-3">
            {PREP_STEPS.map((item) => (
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

        {/* Painting Reviews */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">
            What London, Ontario Homeowners Say About Our Painting Services
          </h2>
          <ServiceReviews
            reviews={paintingReviews}
            googleMapsUrl="https://www.google.com/maps/search/?api=1&query=Tradecy+Inc+London+Ontario"
          />
        </div>

        {/* CTA Banner */}
        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning an Interior or Exterior Painting Project in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a free painting estimate.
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