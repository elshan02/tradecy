import type { Metadata } from "next";
import Link from "next/link";
import ServiceReviews, { type ManualReview } from "@/components/ServiceReviews";
import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Bathroom Renovations in London, Ontario",
  description:
    "Custom bathroom renovations in London, ON by Tradecy Inc. Walk-in showers, vanities, tile work, waterproofing, and complete bathroom remodeling.",
  alternates: {
    canonical: "/services/bathroom",
  },
};

const bathroomPhotos: GalleryPhoto[] = [
  {
    src: "/projects/bathroom/bathroompic-1.webp",
    alt: "Custom walk-in glass shower renovation in London, Ontario by Tradecy Inc.",
    caption: "Custom Walk-In Glass Shower",
  },
  {
    src: "/projects/bathroom/bathroompic-2.webp",
    alt: "Modern bathroom vanity and quartz countertop remodel in London, ON",
    caption: "Double Vanity & Quartz Countertop",
  },
  {
    src: "/projects/bathroom/bathroompic-3.webp",
    alt: "Waterproof porcelain tile shower wall and niche installation in London, Ontario",
    caption: "Porcelain Tile & Recessed Niche",
  },
  {
    src: "/projects/bathroom/bathroompic-4.webp",
    alt: "Master en-suite freestanding tub renovation in London, ON by Tradecy Inc.",
    caption: "Master En-Suite Remodel",
  },
  // {
  //   src: "/projects/bathroom/bathroompic-5.webp",
  //   alt: "Main family bathroom renovation with heated tile floor in London, Ontario",
  //   caption: "Main Family Bathroom Upgrade",
  // },
  // {
  //   src: "/projects/bathroom/bathroompic-6.webp",
  //   alt: "Powder room vanity, mirror, and lighting remodel in London, ON",
  //   caption: "Powder Room Modernization",
  // },
];

const bathroomReviews: ManualReview[] = [
  {
    author: "T L",
    date: "Google Review",
    rating: 5,
    text: "We used this company, Tradecy, for some home renovations, and couldn’t be more pleased with the outcome. We had a leak in our upstairs tub that ruined our kitchen ceiling below. He fixed the ceiling and painted it and changed out a light fixture, and he did a beautiful job! After he fixed the leak in the tub, he renovated our outdated bathroom. He did a wonderful job! Very professional, trustworthy, and kept the house clean throughout the process. He covered all the floors where he was working and cleaned up after himself. I highly recommend this company for renovations. We will definitely use them on any future renovations that we do!!!",
  },
  {
    author: "Ram Mehta",
    date: "Google Review",
    rating: 5,
    text: "Asir is great! He fixed a big hole in my bathroom ceiling, replaced my faucet and lights, painted, and even repaired a tough sink leak. He’s professional, friendly, and clearly takes pride in his work. I’d definitely call him again and recommend him to others.",
  },
  {
    author: "Krishanthy Shu",
    date: "Google Review",
    rating: 5,
    text: "Reliable, Hardworking and Professional individuals with affordable service. Renovated our bathrooms…excellent",
  },
  {
    author: "Jan Hunter",
    date: "Google Review",
    rating: 5,
    text: "Asir & his team were fantastic to work with. We had two (2!) bathrooms completely renovated and they look absolutely amazing! Asir was very open minded about any small changes partway through the projects and very willing to work with us on any details. His clean up after was also impeccable. For any projects in the future, I am 100% reaching out to Tradecy again ",
  },
];

const BathroomSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Bathroom Renovations in London, Ontario",
  serviceType: "Bathroom Remodeling",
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
    "Custom bathroom renovations in London, Ontario including walk-in showers, vanities, tile work, waterproofing, and complete bathroom remodeling.",
};

export default function BathroomPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(BathroomSchemaJsonLd),
        }}
      />

      <div className="container">
        {/* SEO Header & Intro */}
        <header>
          <span className="eyebrow">Bathroom Remodeling — London, ON</span>
          <h1 className="page-title">
            Bathroom Renovations &amp; Remodeling in London, Ontario
          </h1>
          <p className="lead-text">
            Upgrade your en-suite, main bathroom, or powder room with Tradecy
            Inc. We specialize in custom walk-in glass showers, waterproof
            tiling, freestanding tubs, double vanities, and heated floors in
            London, ON.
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

        {/* Bathroom Photo Gallery */}
        <div style={{ marginTop: "48px" }}>
          <h2 className="section-title">Bathroom Project Gallery</h2>
          <PhotoGallery photos={bathroomPhotos} />
        </div>

        {/* Bathroom Reviews */}
        <div style={{ marginTop: "56px" }}>
          <h2 className="section-title">
            What London, Ontario Homeowners Say About Our Bathroom Renovations
          </h2>
          <ServiceReviews
            reviews={bathroomReviews}
            googleMapsUrl="https://www.google.com/maps/search/?api=1&query=Tradecy+Inc+London+Ontario"
          />
        </div>

        {/* CTA Banner */}
        <div className="cta-banner">
          <div>
            <h2 className="card-title" style={{ color: "#ffffff" }}>
              Planning a Bathroom Renovation in London, ON?
            </h2>
            <p className="card-text" style={{ color: "#cbd5e1" }}>
              Contact Tradecy Inc. at 226-224-5070 for a free consultation.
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