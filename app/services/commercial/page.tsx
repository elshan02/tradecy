import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Commercial Renovations & Build-Outs in London, Ontario",
  description:
    "Reliable commercial renovations in London, ON by Tradecy Inc. Office build-outs, retail refreshes, clinics, studios, and landlord tenant improvements on schedule.",
  alternates: {
    canonical: "/services/commercial",
  },
};

const COMMERCIAL_SERVICES = [
  {
    title: "Office & Professional Suite Build-Outs",
    description:
      "Partition walls, private offices, meeting rooms, reception desks, acoustic ceilings, and modern LED lighting tailored to your team's workflow.",
  },
  {
    title: "Retail & Customer-Facing Refreshes",
    description:
      "Storefront interior upgrades, service counters, display millwork, brand-matched painting, and clean trim details built to impress customers.",
  },
  {
    title: "Clinics, Salons & Wellness Studios",
    description:
      "Sound-insulated treatment rooms, welcoming waiting areas, custom cabinetry, sink rough-ins, and easy-to-clean commercial flooring.",
  },
  {
    title: "Landlord & Tenant Improvements",
    description:
      "White-box prep, lease turnarounds, partition reconfigurations, and code-compliant unit upgrades for commercial landlords and property managers.",
  },
  {
    title: "Commercial Flooring & Wall Finishes",
    description:
      "Heavy-traffic luxury vinyl plank, carpet tile, commercial tile, drywall repairs, and scuff-resistant paints engineered for daily business use.",
  },
  {
    title: "Break Rooms & Accessible Washrooms",
    description:
      "Staff kitchenettes, cabinetry, durable countertops, and clean, functional washroom renovations coordinated with licensed trades.",
  },
];

const COMMERCIAL_STEPS = [
  {
    step: "01",
    title: "Site Walkthrough & Opening Target",
    text: "We inspect your commercial unit in London, review lease or brand requirements, and align on your target opening date.",
  },
  {
    step: "02",
    title: "Detailed Scope & Trade Schedule",
    text: "You get a clear written quote with material lead times, licensed trade coordination, and phased or off-hours work options.",
  },
  {
    step: "03",
    title: "Clean Execution & On-Time Handover",
    text: "We keep neighboring units protected, maintain tight schedule discipline, and hand over a spotless, move-in-ready space.",
  },
];

const CommercialSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Commercial Renovations in London, Ontario",
  serviceType: "Commercial Contracting & Tenant Improvements",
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
    "Commercial renovations, office build-outs, retail refreshes, clinic spaces, and landlord tenant improvements in London, Ontario by Tradecy Inc.",
};

export default function CommercialPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CommercialSchemaJsonLd),
        }}
      />

      <div className="container">
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Commercial Contracting — London, ON</span>
          <h1 className="page-title">
            Commercial Renovations &amp; Build-Outs in London, Ontario
          </h1>
          <p className="lead-text">
            Upgrading an office, retail storefront, clinic, or commercial unit?
            Tradecy Inc. delivers clean, durable commercial renovations across
            London, Ontario—with disciplined schedules, transparent quotes, and
            minimal disruption to your business.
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
          <h2 className="section-title">Commercial Services We Offer</h2>
          <div className="grid-3">
            {COMMERCIAL_SERVICES.map((item) => (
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
            {COMMERCIAL_STEPS.map((item) => (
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
              Need a Commercial Contractor in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 to schedule a site walkthrough.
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