"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";

const SERVICE_OPTIONS = [
  "Kitchen Renovation",
  "Bathroom Renovation",
  "Basement Finishing / Renovation",
  "Laundry Room / Mudroom",
  "Handyman Services",
  "Interior / Exterior Painting",
  "Decks & Fences",
  "Full Home / Multiple Rooms",
  "Other",
];

function formatPhoneNumber(raw: string): string {
  // Keep digits only; strip leading country code "1" if 11 digits entered
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function QuoteForm() {
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handlePhoneChange(e: ChangeEvent<HTMLInputElement>) {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);

    const digits = formatted.replace(/\D/g, "");
    if (digits.length === 10) {
      setPhoneError("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    // Validate 10-digit Canadian/North American phone number
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length !== 10) {
      const missing = 10 - phoneDigits.length;
      setPhoneError(
        `Please enter a full 10-digit phone number (${missing} digit${missing === 1 ? "" : "s"} missing).`
      );
      return;
    }

    setPhoneError("");
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage("Form is not configured yet. Please call 226-224-5070.");
      return;
    }

    const selectedService = String(formData.get("service") || "Renovation");
    formData.set("phone", phone);
    formData.append("access_key", accessKey);
    formData.append("subject", `New Free Quote Request (${selectedService}) — Tradecy.ca`);
    formData.append("from_name", "Tradecy.ca Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setPhone("");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Something went wrong. Please call 226-224-5070."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or call 226-224-5070.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="quote-form" style={{ marginTop: "18px" }}>
      {/* Hidden honeypot field to block spam bots */}
      <input
        type="checkbox"
        name="botcheck"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <input
        type="text"
        name="name"
        placeholder="Full Name *"
        required
        className="form-input"
      />

      <input
        type="tel"
        name="phone"
        inputMode="numeric"
        value={phone}
        onChange={handlePhoneChange}
        placeholder="Phone *"
        required
        aria-invalid={Boolean(phoneError)}
        className="form-input"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        className="form-input"
      />

      <input
        type="text"
        name="postalCode"
        placeholder="Postal Code"
        className="form-input"
      />

      <select
        name="service"
        required
        defaultValue=""
        aria-label="Select a service"
        className="form-input form-select full-span"
      >
        <option value="" disabled>
          Select a Service *
        </option>
        {SERVICE_OPTIONS.map((service) => (
          <option key={service} value={service}>
            {service}
          </option>
        ))}
      </select>

      <textarea
        name="message"
        rows={3}
        placeholder="Briefly describe your project... *"
        required
        className="form-textarea full-span"
      />

      {phoneError && (
        <p className="form-feedback form-feedback-error full-span">
          {phoneError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary full-span"
      >
        {status === "sending" ? "Sending..." : "Get a Free Quote"}
      </button>

      <p
        className="full-span"
        style={{
          fontSize: "0.78rem",
          color: "var(--text-muted)",
          textAlign: "center",
          marginTop: "-4px",
        }}
      >
        By submitting, you agree to our{" "}
        <Link
          href="/privacy-policy"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Privacy Policy
        </Link>
        .
      </p>

      {status === "success" && (
        <p
          role="status"
          className="form-feedback form-feedback-success full-span"
        >
          ✓ Thank you! Your quote request has been received. Our team will get
          back to you shortly, or call us at 226-224-5070.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="form-feedback form-feedback-error full-span"
        >
          {errorMessage}
        </p>
      )}
    </form>
  );
}