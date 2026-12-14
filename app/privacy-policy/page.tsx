import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read how Tradecy Inc. in London, Ontario collects, uses, and protects your personal information when you request a renovation quote or visit tradecy.ca.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="container-narrow">
        <header>
          <span className="eyebrow">Legal &amp; Privacy</span>
          <h1 className="page-title">Privacy Policy</h1>
          <p className="lead-text">
            Effective Date: December 2026 — Tradecy Inc. (&ldquo;Tradecy&rdquo;,
            &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is
            committed to protecting the privacy of homeowners and visitors who
            use <strong>tradecy.ca</strong>.
          </p>
        </header>

        <div className="prose" style={{ marginTop: "36px", color: "var(--text-muted)" }}>
          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            1. Information We Collect
          </h2>
          <p>
            When you submit a free quote request on our website, call us, or
            email us directly, we collect only the information you choose to
            provide, which may include your full name, phone number, email
            address, postal code, selected renovation service, and a brief
            description of your project.
          </p>
          <p>
            When you browse tradecy.ca, basic technical information (such as
            browser type, device type, pages visited, and referring source) may
            also be collected automatically through standard web hosting logs or
            analytics tools to help us maintain and improve the website.
          </p>

          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            2. How We Use Your Information
          </h2>
          <p>We use your personal information strictly to:</p>
          <ul style={{ marginTop: "10px", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <li>Respond to your quote request and answer questions about your project</li>
            <li>Schedule on-site consultations and prepare written renovation estimates</li>
            <li>Communicate with you regarding active or completed renovation work</li>
            <li>Measure website performance and improve our local services in London, Ontario</li>
          </ul>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal
            information to third parties.
          </p>

          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            3. Third-Party Services &amp; Analytics
          </h2>
          <p>
            To operate tradecy.ca reliably, we use trusted third-party service
            providers that may process limited data on our behalf:
          </p>
          <ul style={{ marginTop: "10px", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <li>
              <strong>Web3Forms:</strong> Securely forwards your quote form
              submissions to our business email inbox.
            </li>
            <li>
              <strong>Vercel:</strong> Hosts our website and delivers pages securely over HTTPS.
            </li>
            <li>
              <strong>Google Services:</strong> Displays public Google Reviews
              on our website and, when enabled, helps measure website traffic
              and ad performance (such as Google Analytics 4 and Google Ads).
            </li>
            <li>
              <strong>Meta Pixel (when enabled):</strong> Helps measure the
              effectiveness of our local renovation ads on Facebook and Instagram.
            </li>
          </ul>

          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            4. Cookies &amp; Tracking Technologies
          </h2>
          <p>
            Analytics and advertising tools may use cookies or similar browser
            technologies to understand how visitors find our website (for
            example, whether a quote request came from Google Search or a social
            media ad). You can block or clear cookies at any time through your
            browser settings, and doing so will not prevent you from requesting
            a quote or calling us.
          </p>

          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            5. Data Retention &amp; Security
          </h2>
          <p>
            We retain quote inquiries and project communications only for as
            long as needed to provide estimates, complete renovation projects,
            or meet Canadian legal, accounting, and warranty obligations. We use
            encrypted HTTPS connections and reasonable safeguards to protect
            your information from unauthorized access.
          </p>

          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            6. Your Privacy Rights (Canada — PIPEDA)
          </h2>
          <p>
            Under Canada&apos;s Personal Information Protection and Electronic
            Documents Act (PIPEDA), you have the right to request access to the
            personal information we hold about you, ask for corrections, or
            request that we delete your contact details from our records. To
            make a request, contact us using the details below.
          </p>

          <h2 className="card-title" style={{ marginTop: "28px", marginBottom: "10px" }}>
            7. Contact Us About Privacy
          </h2>
          <p>
            If you have any questions about this Privacy Policy or how Tradecy
            Inc. handles your information, please reach out:
          </p>
          <p>
            <strong>Tradecy Inc.</strong>
            <br />
            2491 Tokala Trail, London, ON N6G 0X1, Canada
            <br />
            Phone:{" "}
            <a href="tel:+12262245070" style={{ color: "var(--accent)", fontWeight: 600 }}>
              226-224-5070
            </a>
            <br />
            Email:{" "}
            <a
              href="mailto:tradecycanada@gmail.com"
              style={{ color: "var(--accent)", fontWeight: 600 }}
            >
              tradecycanada@gmail.com
            </a>
          </p>

          <div className="button-group" style={{ marginTop: "36px" }}>
            <Link href="/" className="btn-outline">
              ← Back to Home
            </Link>
            <Link href="/#free-estimate" className="btn-primary">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}