import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Custom Decks & Fences in London, Ontario",
  description:
    "Custom wood and composite decks, privacy fences, pergolas, porch rebuilds, and deep frost-line footings in London, Ontario built by Tradecy Inc.",
  alternates: { 
    canonical: "/services/decks-fences",
  },
};

const DECK_FENCE_SERVICES = [
  {
    title: "Pressure-Treated & Cedar Decks",
    description:
      "Custom single-level and multi-level wood decks framed cleanly for strength, proper drainage, and years of outdoor living in London, ON.",
  },
  {
    title: "Low-Maintenance Composite Decks",
    description:
      "Hidden-fastener composite decking engineered to resist splintering, warping, and fading through Ontario summers and winters.",
  },
  {
    title: "Privacy Wood Fences & Gates",
    description:
      "Board-on-board, horizontal slat, and full-privacy wood fences with reinforced posts and sag-resistant heavy-duty backyard gates.",
  },
  {
    title: "Deep Frost-Line Footings",
    description:
      "Concrete sonotube and pier footings set below the Southwestern Ontario frost line so your deck and fence posts stay level year after year.",
  },
  {
    title: "Stairs, Railings & Pergolas",
    description:
      "Code-compliant deck stairs, aluminum or glass railing systems, privacy screens, and custom backyard pergolas.",
  },
  {
    title: "Front Porch Rebuilds & Deck Repairs",
    description:
      "Replacing rotted joists, deck boards, railings, and aging front steps to restore safety and curb appeal.",
  },
];

const BUILD_STEPS = [
  {
    step: "01",
    title: "On-Site Layout & Material Quote",
    text: "We measure your yard, check property lines and utility locates, and compare pressure-treated, cedar, and composite options clearly.",
  },
  {
    step: "02",
    title: "Solid Footings & Code Framing",
    text: "We dig deep frost-line footings, install proper ledger flashing, and frame every post, beam, and joist to Ontario Building Code standards.",
  },
  {
    step: "03",
    title: "Clean Finish & Yard Clean-Up",
    text: "All boards, railings, and gates are aligned cleanly, and we haul away old lumber and scrap so your backyard is ready to enjoy.",
  },
];

const DeckFenceSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom Decks and Fences in London, Ontario",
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
    "Custom pressure-treated, cedar, and composite decks, privacy fences, pergolas, railings, and front porch rebuilds in London, Ontario.",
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
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Decks &amp; Fences — London, ON</span>
          <h1 className="page-title">
            Custom Decks &amp; Fence Installation in London, Ontario
          </h1>
          <p className="lead-text">
            Upgrade your backyard with a custom deck or privacy fence engineered
            to handle Southwestern Ontario winters. Tradecy Inc. builds
            pressure-treated, cedar, and composite decks, railings, stairs,
            pergolas, front porches, and privacy fences across London, Ontario.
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

        {/* What We Build */}
        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Deck &amp; Fence Services</h2>
          <div className="grid-3">
            {DECK_FENCE_SERVICES.map((item) => (
              <div key={item.title} className="card">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How We Build */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">Our Deck &amp; Fence Build Process</h2>
          <div className="grid-3">
            {BUILD_STEPS.map((item) => (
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
              Planning a Deck or Fence Project in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a free outdoor estimate.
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