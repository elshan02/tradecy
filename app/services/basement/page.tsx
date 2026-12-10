import type { Metadata } from "next";
import Link from "next/link";

import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";
import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Basement Renovations in London, Ontario",
  description:
    "Transform your unfinished basement into a family rec room, home gym, extra bedroom, or legal suite with professional basement finishing in London, ON by Tradecy Inc.",
  alternates: {
    canonical: "/services/basement",
  },
};

const basementPhotos: GalleryPhoto[] = [
  {
    src: "/projects/basement/basementpic-1.webp",
    alt: "Finished basement with family rec room and wet bar in London, Ontario by Tradecy Inc.",
    caption: "Family Rec Room & Wet Bar",
  },
  {
    src: "/projects/basement/basementpic-2.webp",
    alt: "Basement finishing with home gym and storage area in London, ON by Tradecy Inc.",
    caption: "Home Gym & Storage",
  },
  {
    src: "/projects/basement/basementpic-3.webp",
    alt: "Basement renovation with 3-piece bathroom and bedroom in London, Ontario by Tradecy Inc.",
    caption: "3-Piece Bathroom & Bedroom",
  },
];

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
          <div className="button-group">
            <Link href="/#free-estimate" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href="tel:+12262245070" className="btn-outline">
              Call 226-224-5070
            </a>
          </div>
        </header>

        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Basement Project Gallery</h2>
          <PhotoGallery photos={basementPhotos} />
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
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}