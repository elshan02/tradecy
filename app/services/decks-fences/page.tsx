import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Custom Decks & Fences in London, Ontario",
  description:
    "Custom wood and composite decks, pergolas, porch rebuilds, and privacy fence installation in London, Ontario built with deep frost-line footings by Tradecy Inc.",
  alternates: {
    canonical: "/services/decks-fences",
  },
};

const DeckFenceSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Decks and Fences in London, Ontario",
  serviceType: "Deck Building & Fence Installation",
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
    "Custom pressure-treated, cedar, and composite decks, railings, pergolas, porch rebuilds, and privacy fences built for Southwestern Ontario winters in London, ON.",
};

export default function DeckFencesPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(DeckFenceSchemaJsonLd),
        }}
      />
      <div className="container">
        <header>
          <span className="eyebrow">Decks &amp; Fences — London, ON</span>
          <h1 className="page-title">
            Custom Decks &amp; Fence Installation in London, Ontario
          </h1>
          <p className="lead-text">
            Upgrade your backyard with a custom deck or privacy fence engineered
            for Ontario winters. Tradecy Inc. builds pressure-treated, cedar,
            and composite decks, railings, stairs, pergolas, porch rebuilds, and
            full-privacy wood fences across London, Ontario.
          </p>
        </header>

        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Decks &amp; Fences Project Gallery</h2>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="gallery-box">
                [Decks &amp; Fences Photo {item} + Alt Text]
              </div>
            ))}
          </div>
        </div>

        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning a Deck or Fence Installation in London, ON?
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