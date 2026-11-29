import type { Metadata } from "next";
import Link from "next/link";
import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";

export const metadata: Metadata = {
  title: "Handyman Services & Home Repairs in London, Ontario",
  description:
    "Dependable handyman services and home repairs in London, ON by Tradecy Inc. Drywall patching, baseboards, door framing, water-damage repairs, fixtures, and trim carpentry.",
  alternates: {
    canonical: "/services/handyman",
  },
};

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
    "Reliable handyman services in London, Ontario including drywall repair, baseboard and trim replacement, door framing, caulking, light fixtures, and general home maintenance.",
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
        <header>
          <span className="eyebrow">Handyman &amp; Home Repairs — London, ON</span>
          <h1 className="page-title">
            Reliable Handyman Services in London, Ontario
          </h1>
          <p className="lead-text">
            Need smaller home repairs done right the first time? Tradecy Inc.
            handles drywall patching, water-damage framing and baseboard
            replacement, interior door adjustments, trim carpentry, caulking,
            and fixture installations across London, Ontario.
          </p>
        </header>

        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Handyman Project Gallery</h2>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="gallery-box">
                [Handyman Photo {item} + Alt Text]
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">
            What London, Ontario Homeowners Say About Our Handyman Services
          </h2>
          <ServiceReviews
            reviews={handymanReviews}
            googleMapsUrl="https://www.google.com/maps/search/?api=1&query=Tradecy+Inc+London+Ontario"
          />
        </div>

        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Need a Handyman in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a free estimate.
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