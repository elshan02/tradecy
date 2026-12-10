import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home Renovation Services in London, ON",
  description:
    "Explore home renovation services in London, Ontario by Tradecy Inc.: bathroom, kitchen, basement, laundry room, handyman, painting, and decks & fences.",
  alternates: {
    canonical: "/services",
  },
};

const ALL_SERVICES = [
  {
    id: "kitchen",
    title: "Kitchen Renovations",
    href: "/services/kitchen",
    summary:
      "Open-concept wall removals, custom cabinetry, quartz countertops, islands, and tile backsplashes.",
  },
  {
    id: "bathroom",
    title: "Bathroom Renovations",
    href: "/services/bathroom",
    summary:
      "Walk-in glass showers, waterproof tile systems, freestanding tubs, vanities, and heated floors.",
  },
  {
    id: "basement",
    title: "Basement Renovations",
    href: "/services/basement",
    summary:
      "Basement finishing, family rec rooms, extra bedrooms, 3-piece bathrooms, and legal secondary suites.",
  },
  {
    id: "laundry",
    title: "Laundry Room Renovations",
    href: "/services/laundry",
    summary:
      "Custom storage cabinets, folding counters, utility sinks, waterproof flooring, and mudroom built-ins.",
  },
  {
    id: "handyman",
    title: "Handyman Services",
    href: "/services/handyman",
    summary:
      "Drywall repairs, baseboards and trim, door and hardware installation, caulking, and general home repairs.",
  },
  {
    id: "painting",
    title: "Interior & Exterior Painting",
    href: "/services/painting",
    summary:
      "Wall, ceiling, trim, and door painting, drywall patching, cabinet spraying, and exterior staining.",
  },
  {
    id: "decks-fences",
    title: "Decks & Fences",
    href: "/services/decks-fences",
    summary:
      "Custom pressure-treated, cedar, and composite decks, pergolas, porch rebuilds, and privacy fences.",
  },
];

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">What We Do</span>
        <h1 className="page-title">
          Home Renovation Services in London, Ontario
        </h1>
        <p className="lead-text">
          Tradecy Inc. provides complete design, build, and remodeling services
          for homeowners across London, Ontario and surrounding communities.
        </p>
        <div className="button-group">
            <Link href="/#free-estimate" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href="tel:+12262245070" className="btn-outline">
              Call 226-224-5070
            </a>
          </div>

        <div className="grid-2">
          {ALL_SERVICES.map((service) => (
            <div key={service.id} id={service.id} className="card">
              <div>
                <h2 className="card-title">{service.title}</h2>
                <p className="card-text">{service.summary}</p>
              </div>
              <Link href={service.href} className="card-link">
                View More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}