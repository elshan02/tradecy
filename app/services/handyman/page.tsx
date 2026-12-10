import type { Metadata } from "next";
import Link from "next/link";
import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";

export const metadata: Metadata = {
  title: "Handyman Services & Home Repairs in London, Ontario",
  description:
    "Reliable handyman services in London, ON by Tradecy Inc. TV mounting, curtain rods & blinds, drywall patching, baseboards, door framing, fixture swaps, and home repairs.",
  alternates: {
    canonical: "/services/handyman",
  },
};

const HANDYMAN_SERVICES = [
  {
    title: "TV Mounting & Wall Installations",
    description:
      "Secure, level TV wall mounting into studs or masonry, floating shelves, mirrors, heavy artwork, and concealed cord tidying.",
  },
  {
    title: "Curtain Rods, Blinds & Hardware",
    description:
      "Precise measurement and installation of curtain rods, window blinds, closet organizers, towel bars, and door hardware.",
  },
  {
    title: "Drywall Patching & Touch-Ups",
    description:
      "Seamless patching for drywall holes, ceiling repairs, nail pops, water-damage stains, sanding, priming, and paint touch-ups.",
  },
  {
    title: "Doors, Baseboards & Trim Carpentry",
    description:
      "Replacing water-damaged baseboards and door framing, adjusting sticking interior doors, installing casings, and repairing trim.",
  },
  {
    title: "Faucets, Light Fixtures & Caulking",
    description:
      "Swapping outdated light fixtures, bathroom faucets, showerheads, vanity hardware, and re-caulking tubs, sinks, and showers.",
  },
  {
    title: "General Home Maintenance & Repairs",
    description:
      "Furniture assembly, weatherstripping, squeaky floor fixes, minor exterior repairs, and punch-list items before selling or moving in.",
  },
];

const HANDYMAN_STEPS = [
  {
    step: "01",
    title: "Send Your Task List",
    text: "Tell us what needs fixing or installing—whether it's one TV mount or a full list of small home repairs around your London home.",
  },
  {
    step: "02",
    title: "Upfront, Fair Pricing",
    text: "We give you a clear estimate and arrival window with no surprise add-ons, bringing the right anchors, fasteners, and tools.",
  },
  {
    step: "03",
    title: "Clean, Level & Built to Hold",
    text: "Everything is aligned properly, secured safely, and left spotless—with full floor protection and clean-up before we leave.",
  },
];

const handymanReviews: ManualReview[] = [
  {
    author: "Fadi Obeid",
    date: "Google Review",
    rating: 5,
    text: "We hired Asir to install curtain rods and blinds in our living room, and he did an excellent job. He was punctual, professional, and very detail-oriented. He also helped with some minor touch-ups in our powder room and assisted with hanging artwork, making sure everything was properly aligned and secure. His work was efficient, clean, and done with care. We really appreciated his helpful attitude and willingness to go the extra mile. Highly recommend Asir for any home installation or handyman work.",
  },
  {
    author: "Falonne Ntelo",
    date: "Google Review",
    rating: 5,
    text: "I’m name is FALONNE and Asir did a great job at my house with my TV and I loved the result his put on two tv’s up for me just in a couple minutes and his was really nice",
  },
  {
    author: "Cory G",
    date: "Google Review",
    rating: 5,
    text: "Fantastic work mounting our TV! A fast professional job and i would recommend Asir if you need yours mounted as well!",
  },
  {
    author: "Nahid Modaressi",
    date: "Google Review",
    rating: 5,
    text: "Their work is excellent and professional, and I am completely satisfied with entrusting them with the TV installation.",
  },
];

const HandymanSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Handyman Services in London, Ontario",
  serviceType: "Handyman & Home Repair Services",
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
    "Reliable handyman services in London, Ontario including TV mounting, curtain rods and blinds, drywall repair, baseboards, door framing, and general home maintenance.",
};

export default function HandymanPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HandymanSchemaJsonLd),
        }}
      />

      <div className="container">
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Handyman &amp; Home Repairs — London, ON</span>
          <h1 className="page-title">
            Reliable Handyman Services in London, Ontario
          </h1>
          <p className="lead-text">
            Need home repairs or installations handled cleanly and safely?
            Tradecy Inc. provides dependable handyman services across London,
            Ontario—from TV wall mounting, blinds, and curtain rods to drywall
            patching, trim carpentry, and everyday home maintenance.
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
          <h2 className="section-title">Handyman Services We Offer</h2>
          <div className="grid-3">
            {HANDYMAN_SERVICES.map((item) => (
              <div key={item.title} className="card">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How Our Handyman Visits Work */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">How It Works</h2>
          <div className="grid-3">
            {HANDYMAN_STEPS.map((item) => (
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

        {/* Handyman Reviews */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">
            What London, Ontario Homeowners Say About Our Handyman Services
          </h2>
          <ServiceReviews
            reviews={handymanReviews}
            googleMapsUrl="https://www.google.com/maps/search/?api=1&query=Tradecy+Inc+London+Ontario"
          />
        </div>

        {/* CTA Banner */}
        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Need a Reliable Handyman in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a quick quote.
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