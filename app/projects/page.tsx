import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Home Renovation Portfolio in London, ON",
  description:
    "View recent kitchen, bathroom, basement, and laundry room renovation projects completed across London, Ontario by Tradecy Inc.",
  alternates: {
    canonical: "/projects",
  },
};

const PHOTO_PORTFOLIOS = [
  {
    title: "Kitchen Renovations",
    href: "/services/kitchen",
    image: "/projects/kitchen/kitchenpic-2.webp",
    alt: "Custom kitchen renovation in London, Ontario by Tradecy Inc.",
    summary:
      "Custom cabinetry, quartz countertops, islands, and open-concept layouts.",
  },
  {
    title: "Bathroom Renovations",
    href: "/services/bathroom",
    image: "/projects/bathroom/bathroompic-1.webp",
    alt: "Custom bathroom renovation and tile work in London, Ontario by Tradecy Inc.",
    summary:
      "Walk-in glass showers, waterproof tiling, vanities, and heated floors.",
  },
  {
    title: "Basement Renovations",
    href: "/services/basement",
    image: "/projects/basement/basementpic-3.webp",
    alt: "Finished basement renovation in London, Ontario by Tradecy Inc.",
    summary:
      "Finished family rec rooms, extra bedrooms, lighting, and basement baths.",
  },
  {
    title: "Laundry Room Renovations",
    href: "/services/laundry",
    image: "/projects/laundry/laundrypic-3.jpg",
    alt: "Custom laundry room renovation in London, Ontario by Tradecy Inc.",
    summary:
      "Built-in storage cabinets, folding counters, utility sinks, and flooring.",
  },
];

const MORE_SERVICES = [
  {
    title: "Handyman Services",
    href: "/services/handyman",
    summary:
      "TV mounting, curtain rods & blinds, drywall patching, doors, and trim.",
  },
  {
    title: "Interior & Exterior Painting",
    href: "/services/painting",
    summary:
      "Walls, ceilings, trim, kitchen cabinets, garage doors, and deck staining.",
  },
  {
    title: "Decks & Fences",
    href: "/services/decks-fences",
    summary:
      "Pressure-treated, cedar, and composite decks, pergolas, and privacy fences.",
  },
];

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Portfolio — London, Ontario</span>
        <h1 className="page-title">
          Our Renovation Projects in London, Ontario
        </h1>
        <p className="lead-text">
          Explore our completed kitchen, bathroom, basement, and laundry room
          renovations across London, ON.
        </p>

        {/* Photo-Backed Portfolio Categories */}
        <div className="grid-2">
          {PHOTO_PORTFOLIOS.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="gallery-card">
                <div className="gallery-img-wrap">
            <Image
              src={category.image}
              alt={category.alt}
              width={800}
              height={600}
              className="gallery-img"
            />
          </div>
          <div style={{ padding: "20px 22px" }}>
            <h2 className="card-title">{category.title}</h2>
            <p className="card-text">{category.summary}</p>
            <span className="card-link" style={{ marginTop: "12px" }}>
              View Gallery →
            </span>
          </div>
        </Link>
      ))}
    </div>

    {/* Additional Services */}
    <div style={{ marginTop: "56px" }}>
      <h2 className="section-title">More Renovation &amp; Repair Services</h2>
      <div className="grid-3">
        {MORE_SERVICES.map((service) => (
          <Link key={service.title} href={service.href} className="card">
            <div>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-text">{service.summary}</p>
            </div>
            <span className="card-link">Explore Service →</span>
          </Link>
        ))}
      </div>
    </div>

    {/* CTA Banner */}
    <div className="cta-banner">
      <div>
        <h2 className="card-title" style={{ color: "#ffffff" }}>
          Ready to Start Your Next Project in London, ON?
        </h2>
        <p className="card-text" style={{ color: "#cbd5e1" }}>
          Call Tradecy Inc. at 226-224-5070 or request a free estimate
          online.
        </p>
      </div>
      <Link href="/#free-estimate" className="btn-primary">
        Request a Quote
      </Link>
    </div>
  </div>
</section>
  )
}