import type { Metadata } from "next";
import Link from "next/link";

import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";
import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Kitchen Renovations in London, Ontario",
  description:
    "Upgrade your home with custom kitchen renovations in London, ON. Tradecy Inc. handles layout design, cabinetry, countertops, lighting, and flooring.",
  alternates: {
    canonical: "/services/kitchen",
  },
};


const kitchenReviews: ManualReview[] = [
  {
    author: "Sarah O'Connor",
    date: "Google Review",
    rating: 5,
    text: "Tradecy Handyman Services did a great job with my kitchen renovation. Very professional and reliable—thank you!"
  },
  // {
  //   author: "[Client Name 2]",
  //   date: "Google Review",
  //   rating: 5,
  //   text: "[Paste a second kitchen renovation review from Google Maps here]",
  // },
  // {
  //   author: "[Client Name 3]",
  //   date: "Google Review",
  //   rating: 5,
  //   text: "[Paste a third kitchen renovation review from Google Maps here]",
  // }
  
];

const kitchenPhotos: GalleryPhoto[] = [
  {
    src: "/projects/kitchen/kitchenpic-1.webp",
    alt: "Modern kitchen renovation in London, ON by Tradecy Inc.",
    caption: "Modern Kitchen Makeover",
  },
  {
    src: "/projects/kitchen/kitchenpic-2.webp",
    alt: "Custom kitchen cabinetry and quartz countertop remodel in London, Ontario",
    caption: "Custom Cabinetry & Quartz Countertops",
  },
  {
    src: "/projects/kitchen/kitchenpic-3.webp",
    alt: "Kitchen island renovation with pendant lighting in London, ON by Tradecy Inc.",
    caption: "Kitchen Island & Pendant Lighting",
  },
];

const KitchenSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Kitchen Renovations in London, Ontario",
  serviceType: "Kitchen Remodeling",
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
    "Custom kitchen renovations in London, Ontario including layout redesign, custom cabinetry, quartz countertops, islands, tile backsplashes, plumbing, and lighting.",
};

export default function KitchenPage() {
  return (
    <section className="section">
      <script 
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(KitchenSchemaJsonLd),
      }}
      />
      <div className="container">
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Kitchen Remodeling — London, ON</span>
          <h1 className="page-title">
            Custom Kitchen Renovations in London, Ontario
          </h1>
          <p className="lead-text">
            Tradecy Inc. designs and builds custom kitchens across London,
            Ontario from open-concept wall removals and custom cabinetry to
            quartz countertops, tile backsplashes, islands, and lighting.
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

        {/* Kitchen Photo Gallery Skeleton */}
        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Kitchen Project Gallery</h2>
          <PhotoGallery photos={kitchenPhotos} />
        </div>

        {/* Imported Kitchen Reviews Placeholder */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">
            What London, Ontario Homeowners Say About Our Kitchen Renovations
          </h2>
          <ServiceReviews
            reviews={kitchenReviews}
            googleMapsUrl="https://www.google.com/maps/search/?api=1&query=Tradecy+Inc+London+Ontario"
          />
        </div>

        {/* CTA Banner */}
        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning a Kitchen Remodel in London, ON?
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