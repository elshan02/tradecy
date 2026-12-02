const FAQS = [
    {
    question:
      "Who chooses and supplies the tile, vanities, cabinets, and fixtures?",
    answer:
      "You stay in full control of the look you love. Most homeowners enjoy picking out their own finish fixtures—like faucets, tile, vanities, and lighting—while Tradecy Inc. supplies the construction materials and double-checks all measurements before anything is ordered.",
  },
  {
    question:
      "What if we want to make a small adjustment partway through the renovation?",
    answer:
      "We know ideas can evolve once walls open up and you see the space taking shape. We keep communication open throughout the project, walk you through any small changes clearly, and confirm adjustments together before moving forward.",
  },
  {
    question:
      "Do you only take on full room renovations, or smaller home projects too?",
    answer:
      "We handle both. Alongside full kitchen, bathroom, basement, laundry room, and deck renovations, our team also takes care of interior and exterior painting, drywall repairs, trim carpentry, TV mounting, and general handyman projects across London, ON.",
  },
  {
    question:
      "How do you protect floors and control dust while renovating an occupied home?",
    answer:
      "Protecting your home is a top priority. Before demolition starts, we lay heavy-duty floor protection along walkways, isolate the active work zone to minimize dust travel, and sweep and tidy the job site at the end of every workday.",
  },
  {
    question: 
    "How do project timelines work?",
    answer:
      "Most bathroom renovations take 2 to 4 weeks, while full kitchen and basement remodels typically take 4 to 8 weeks depending on scope and material lead times. We provide a detailed project schedule before work begins and keep you updated on progress and any changes to the timeline.",
  },
  {
    question:
      "What makes Tradecy Inc. different from other renovation contractors in London, ON?",
    answer:
      "Tradecy Design • Build • Renovate combines formal architectural technology training (Humber College, 2009) and 15+ years of hands-on building with dedicated client communication from start to finish. Our 4.9★ Google rating across London, Byron, Masonville, Oakridge, Hyde Park, and St. Thomas reflects our focus on clean execution and spaces built for everyday life.",
  },
];

const faqSchemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomeFaq() {
  return (
    <section id="faq" className="section-alt">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaJsonLd) }}
      />

      <div className="container-narrow">
        <span className="eyebrow">Common Questions</span>
        <h2 className="section-title">
          Home Renovation FAQs in London, Ontario
        </h2>
        <p className="lead-text">
          Quick answers about timelines, permits, quotes, and working with
          Tradecy Inc.
        </p>

        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.question} className="faq-item">
              <summary className="faq-question">
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}