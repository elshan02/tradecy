import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Laundry Room & Mudroom Renovations in London, Ontario",
  description:
    "Upgrade your laundry room or mudroom in London, ON with custom storage cabinetry, folding counters, utility sinks, waterproof tile flooring, and built-in benches by Tradecy Inc.",
  alternates: {
    canonical: "/services/laundry",
  },
};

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
        </header>

        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Laundry Room Project Gallery</h2>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="gallery-box">
                [Laundry Room Photo {item} + Alt Text]
              </div>
            ))}
          </div>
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
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}