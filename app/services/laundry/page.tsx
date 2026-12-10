import type { Metadata } from "next";
import Link from "next/link";

import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Laundry Room & Mudroom Renovations in London, Ontario",
  description:
    "Upgrade your laundry room or mudroom in London, ON with custom storage cabinetry, folding counters, utility sinks, waterproof tile flooring, and built-in benches by Tradecy Inc.",
  alternates: {
    canonical: "/services/laundry",
  },
};

const laundryPhotos: GalleryPhoto[] = [
  {
    src: "/projects/laundry/laundrypic-1.png",
    alt: "Custom laundry room renovation with upper and lower storage cabinets in London, Ontario by Tradecy Inc.",
    caption: "Custom Laundry Room Cabinets",
  },
  {
    src: "/projects/laundry/laundrypic-2.jpg",
    alt: "Laundry room remodel with butcher-block folding counter and utility sink in London, ON by Tradecy Inc.",
    caption: "Butcher-Block Folding Counter & Utility Sink",
  },
  {
    src: "/projects/laundry/laundrypic-3.jpg",
    alt: "Mudroom renovation with built-in bench and waterproof tile flooring in London, Ontario by Tradecy Inc.",
    caption: "Mudroom Bench & Waterproof Tile Flooring",
  },
];

const LaundrySchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Laundry Room Renovations in London, Ontario",
  serviceType: "Laundry Room & Mudroom Remodeling",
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
    "Custom laundry room and mudroom renovations in London, Ontario including upper and lower storage cabinets, butcher-block or quartz folding counters, utility sinks, plumbing rough-ins, and waterproof flooring.",
};

export default function LaundryPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LaundrySchemaJsonLd),
        }}
      />
      <div className="container">
        <header>
          <span className="eyebrow">Laundry &amp; Mudroom Remodeling — London, ON</span>
          <h1 className="page-title">
            Custom Laundry Room Renovations in London, Ontario
          </h1>
          <p className="lead-text">
            Turn an overlooked utility area into a bright, organized space.
            Tradecy Inc. builds custom laundry rooms and mudrooms across London,
            Ontario with tailored storage cabinetry, folding counters, deep
            laundry sinks, durable waterproof tile or LVP flooring, and built-in
            entry benches.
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
          <h2 className="section-title">Laundry Room Project Gallery</h2>
          <PhotoGallery photos={laundryPhotos} />
        </div>

        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning a Laundry Room Remodel in London, ON?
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