import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Renovation Services",
  description:
    "Explore full-service residential and commercial renovations in London, Ontario by Tradecy Inc. Kitchens, bathrooms, basements, full home remodeling, commercial build-outs, painting, handyman, and decks.",
  alternates: {
    canonical: "/services",
  },
};

interface ServiceItem {
  tag: string;
  title: string;
  href: string;
  summary: string;
  highlights: string[];
  cta: string;
}

const SERVICES: ServiceItem[] = [
  {
    tag: "Whole-Home Remodeling",
    title: "Full Home Renovations",
    href: "/services/full-home",
    summary:
      "Whether you're modernizing an older home or reconfiguring your entire main floor, we coordinate demolition, load-bearing beam work, flooring, millwork, lighting, and multi-room upgrades under one clear schedule and written quote.",
    highlights: [
      "Open-concept wall removals & framing",
      "Hardwood, LVP & tile flooring",
      "Trim, stairs & interior doors",
      "Full-house multi-trade management",
    ],
    cta: "Explore Full Home Renovations →",
  },
  {
    tag: "Commercial Contracting",
    title: "Commercial Renovations",
    href: "/services/commercial",
    summary:
      "From partition walls and reception areas to retail storefronts, professional suites, and landlord unit turnarounds, we deliver code-compliant, commercial-grade finishes with tight timeline control and flexible phasing.",
    highlights: [
      "Office & clinic build-outs",
      "Retail interior refreshes",
      "Tenant & landlord turnarounds",
      "Durable commercial-grade finishes",
    ],
    cta: "Explore Commercial Renovations →",
  },
  {
    tag: "Heart of the Home",
    title: "Kitchen Renovations",
    href: "/services/kitchen",
    summary:
      "Custom kitchen remodeling tailored for everyday cooking and entertaining—from layout improvements and cabinetry installation to countertops, tile backsplashes, and modern lighting.",
    highlights: [
      "Cabinetry & island installations",
      "Quartz & stone countertops",
      "Backsplash tiling & under-cabinet lighting",
      "Plumbing & electrical coordination",
    ],
    cta: "Explore Kitchen Renovations →",
  },
  {
    tag: "Spa-Inspired Upgrades",
    title: "Bathroom Renovations",
    href: "/services/bathroom",
    summary:
      "Waterproof, cleanly finished bathroom remodels built to last—covering walk-in glass showers, tub-to-shower conversions, vanities, heated tile floors, and powder room refreshes.",
    highlights: [
      "Custom tiled walk-in showers",
      "Vanities, fixtures & mirrors",
      "Proper waterproofing & ventilation",
      "Heated & slip-resistant tile flooring",
    ],
    cta: "Explore Bathroom Renovations →",
  },
  {
    tag: "Expanded Living Space",
    title: "Basement Finishing & Renovations",
    href: "/services/basement",
    summary:
      "Transform an unfinished or dated lower level into a warm, bright living space—whether you need a family rec room, home office, guest bedroom, or full basement bathroom.",
    highlights: [
      "Framing, insulation & drywall",
      "Pot lighting & durable LVP flooring",
      "Basement bathrooms & wet bars",
      "Code-compliant egress & layout planning",
    ],
    cta: "Explore Basement Renovations →",
  },
  {
    tag: "Functional Utility",
    title: "Laundry Room Renovations",
    href: "/services/laundry",
    summary:
      "Turn tight or cluttered laundry areas into organized, hardworking spaces with custom folding counters, upper storage cabinets, utility sinks, and moisture-resistant flooring.",
    highlights: [
      "Built-in cabinetry & folding counters",
      "Laundry sinks & plumbing hookups",
      "Waterproof tile or vinyl flooring",
      "Smart storage for narrow rooms",
    ],
    cta: "Explore Laundry Renovations →",
  },
  {
    tag: "Interior & Exterior Finishes",
    title: "Painting Services",
    href: "/services/painting",
    summary:
      "Crisp cut lines, thorough surface prep, and durable low-VOC coatings for walls, ceilings, trim, doors, and exteriors—delivering a spotless refresh with zero mess left behind.",
    highlights: [
      "Walls, ceilings, trim & interior doors",
      "Drywall patching & surface prep",
      "Feature walls & cabinet refreshes",
      "Clean masking & furniture protection",
    ],
    cta: "Explore Painting Services →",
  },
  {
    tag: "Outdoor Living",
    title: "Decks & Fences",
    href: "/services/decks-fences",
    summary:
      "Solidly framed backyard decks, privacy fences, stairs, and railings built to handle Southwestern Ontario seasons—combining clean architectural lines with lasting structural strength.",
    highlights: [
      "Pressure-treated & composite decks",
      "Wood privacy fences & gates",
      "Custom stairs, railings & pergolas",
      "Deck rebuilds & structural repairs",
    ],
    cta: "Explore Decks & Fences →",
  },
  
  {
    tag: "Small Jobs & Repairs",
    title: "Handyman Services",
    href: "/services/handyman",
    summary:
      "Reliable help for your home to-do list—from drywall repairs, trim work, and door adjustments to fixture swaps, mounting, and general maintenance handled with contractor-grade care.",
    highlights: [
      "Drywall patching & trim repairs",
      "Door, lock & hardware adjustments",
      "Fixture, shelving & TV mounting",
      "Pre-sale punch-list fixes",
    ],
    cta: "Explore Handyman Services →",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "96px 0 88px",
          color: "#ffffff",
          backgroundColor: "#031343",
        }}
      >
        <Image
          src="/services-bg.jpg"
          alt="Custom home and commercial renovation craftsmanship in London, Ontario by Tradecy Inc."
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Dark Navy Readability Overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(110deg, rgba(3, 19, 67, 0.88) 0%, rgba(3, 19, 67, 0.72) 55%, rgba(3, 19, 67, 0.58) 100%)",
          }}
        />

        <div
          className="container-narrow"
          style={{ position: "relative", zIndex: 1 }}
        >
          <span
            className="eyebrow"
            style={{ color: "#ffffff", opacity: 0.9 }}
          >
            Design • Build • Renovate
          </span>
          <h1
            className="page-title"
            style={{ color: "#ffffff" }}
          >
            Home &amp; Commercial Renovation Services in London, ON
          </h1>
          <p
            className="lead-text"
            style={{ color: "rgba(255, 255, 255, 0.9)" }}
          >
            From single-room upgrades and handyman repairs to full home
            remodeling and commercial build-outs, Tradecy Inc. delivers clean
            craftsmanship, clear communication, and transparent written quotes
            across London and surrounding communities.
          </p>

          <div className="button-group" style={{ marginTop: "28px" }}>
            <Link href="/#free-estimate" className="btn-primary">
              Get a Free Quote
            </Link>
            <a
              href="tel:+12262245070"
              className="btn-outline"
              style={{
                color: "#ffffff",
                borderColor: "rgba(255, 255, 255, 0.75)",
              }}
            >
              Call 226-224-5070
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-alt">
        <div className="container">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-title">Explore Our Services</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
              marginTop: "28px",
            }}
          >
            {SERVICES.map((service) => (
              <article
                key={service.href}
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--border-color)",
                  borderRadius: "14px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      marginBottom: "8px",
                    }}
                  >
                    {service.tag}
                  </span>

                  <h3 className="card-title" style={{ marginBottom: "10px" }}>
                    {service.title}
                  </h3>

                  <p
                    style={{
                      color: "var(--text-muted)",
                      margin: "0 0 14px",
                      lineHeight: 1.6,
                    }}
                  >
                    {service.summary}
                  </p>

                  <ul
                    style={{
                      paddingLeft: "18px",
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      color: "var(--text-muted)",
                      fontSize: "0.94rem",
                    }}
                  >
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ paddingTop: "6px" }}>
                  <Link href={service.href} className="btn-outline-sm">
                    {service.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section">
        <div className="container-narrow" style={{ textAlign: "center" }}>
          <span className="eyebrow">Free On-Site Estimate</span>
          <h2 className="section-title">Not Sure Where to Start?</h2>
          <p className="lead-text" style={{ marginInline: "auto" }}>
            Tell us about your home or commercial project in London, Byron,
            Masonville, Oakridge, Wortley Village, Hyde Park, or St. Thomas and
            we&apos;ll walk you through options, timeline, and pricing.
          </p>
          <div
            className="button-group"
            style={{ justifyContent: "center", marginTop: "24px" }}
          >
            <Link href="/#free-estimate" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href="tel:+12262245070" className="btn-outline">
              Call 226-224-5070
            </a>
          </div>
        </div>
      </section>
    </>
  );
}