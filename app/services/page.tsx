import { Suspense } from "react";
import Link from "next/link";
import GoogleReviews from "@/components/GoogleReviews";
import QuoteForm from "@/components/QuoteForm";

const SERVICES = [
  {
    title: "Kitchen Renovations",
    href: "/services/kitchen",
    description:
      "Open-concept kitchen remodeling, custom cabinetry, quartz countertops, islands, and backsplashes.",
  },
  {
    title: "Bathroom Renovations",
    href: "/services/bathroom",
    description:
      "Walk-in glass showers, waterproof tile work, freestanding tubs, and modern vanities in London, ON.",
  },
  {
    title: "Basement Renovations",
    href: "/services/basement",
    description:
      "Finished family rec rooms, extra bedrooms, 3-piece bathrooms, wet bars, and legal secondary suites.",
  },
  {
    title: "Laundry Room Renovations",
    href: "/services/laundry",
    description:
      "Custom storage cabinetry, folding counters, utility sinks, waterproof flooring, and mudroom built-ins.",
  },
  {
    title: "Handyman Services",
    href: "/services/handyman",
    description:
      "Drywall repairs, baseboards and trim, door framing, TV mounting, fixtures, and general home repairs.",
  },
  {
    title: "Interior & Exterior Painting",
    href: "/services/painting",
    description:
      "Drywall prep, wall and ceiling painting, trim and door spraying, cabinet refinishing, and staining.",
  },
  {
    title: "Decks & Fences",
    href: "/services/decks-fences",
    description:
      "Custom wood and composite decks, pergolas, porch rebuilds, and privacy fences in London, ON.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section with Free Quote Form */}
      <section id="free-estimate" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              ★ 4.9 Rated Contractor • London, Ontario
            </span>
            <h1 className="page-title">
              Home Renovations &amp; General Contracting in London, Ontario
            </h1>
            <p className="lead-text">
              Tradecy Inc. designs, builds, and renovates custom kitchens,
              bathrooms, finished basements, laundry rooms, decks, and home
              upgrades across London, ON.
            </p>
          </div>

          <div className="hero-form-card">
            <h2 className="hero-form-title">Get a Free Renovation Quote</h2>
            <p className="hero-form-subtitle">
              Serving London, Byron, Masonville, Oakridge &amp; St. Thomas.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* 2. Services Overview Grid */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Renovation Services in London, ON</h2>
          <div className="grid-3">
            {SERVICES.map((service) => (
              <div key={service.title} className="card">
                <div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.description}</p>
                </div>
                <Link href={service.href} className="card-link">
                  View More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Mission Section */}
      <section className="section-alt">
        <div className="container-narrow">
          <h2 className="section-title">Our Mission</h2>
          <p className="lead-text">
            Tradecy Inc. is a full-service design, build, and renovation
            contractor serving London, Ontario and surrounding communities
            including Byron, Masonville, Oakridge, Wortley Village, Hyde Park,
            and St. Thomas. From initial design and building permits to framing
            and finishing, we manage every stage of your remodel.
          </p>
        </div>
      </section>

      {/* 4. Imported Google Reviews (Live via Google Places API) */}
      <section id="google-reviews" className="section">
        <div className="container">
          <h2 className="section-title">Read Our Rave Reviews</h2>
          <Suspense
            fallback={
              <div className="reviews-placeholder">
                Loading Google reviews...
              </div>
            }
          >
            <GoogleReviews />
          </Suspense>
        </div>
      </section>
    </div>
  );
}