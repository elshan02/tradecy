import type { Metadata } from "next";
import Link from "next/link";

import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";

export const metadata: Metadata = {
  title: "Basement Renovations in London, Ontario",
  description:
    "Transform your unfinished basement into a family rec room, home gym, extra bedroom, or legal suite with professional basement finishing in London, ON by Tradecy Inc.",
  alternates: {
    canonical: "/services/basement",
  },
};

const basementReviews: ManualReview[] = [
  {
    author: "Sarah O'Connor",
    date: "Google Review",
    rating: 5,
    text: "Tradecy Handyman Services did a great job with my basement renovation. Very professional and reliable—thank you!",
  },
];

const BasementSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Basement Renovations in London, Ontario",
  serviceType: "Basement Finishing & Remodeling",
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
    "Complete basement finishing and renovations in London, Ontario including framing, insulation, moisture control, drywall, pot lights, flooring, 3-piece bathrooms, and secondary suites.",
};

export default function BasementPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(BasementSchemaJsonLd),
        }}
      />
      <div className="container">
        <header>
          <span className="eyebrow">Basement Finishing — London, ON</span>
          <h1 className="page-title">
            Basement Finishing &amp; Renovations in London, Ontario
          </h1>
          <p className="lead-text">
            Maximize your living space with professional basement renovations in
            London, Ontario. Tradecy Inc. handles framing, insulation, moisture
            barriers, drywall, recessed pot lights, luxury vinyl plank flooring,
            3-piece basement bathrooms, and custom family rec rooms.
          </p>
        </header>

        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Basement Project Gallery</h2>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="gallery-box">
                [Basement Photo {item} + Alt Text]
              </div>
            ))}
          </div>
        </div>

        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning a Basement Renovation in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a free consultation.
            </p>
          </div>
          <Link href="/#free-estimate" className="btn-primary">
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}