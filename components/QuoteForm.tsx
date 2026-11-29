"use client";

import { useState, type FormEvent } from "react";

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage("Form is not configured yet. Please call 226-224-5070.");
      return;
    }

    formData.append("access_key", accessKey);
    formData.append("subject", "New Free Renovation Quote Request — Tradecy.ca");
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
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Something went wrong. Please call 226-224-5070.");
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
        placeholder="Phone Number *"
        required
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
        placeholder="Postal Code (e.g. N6G 0L7) *"
        required
        className="form-input"
      />
      <textarea
        name="message"
        rows={3}
        placeholder="Briefly describe your project..."
        className="form-textarea full-span"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary full-span"
      >
        {status === "sending" ? "Sending..." : "Request Free Quote"}
      </button>

      {status === "success" && (
        <p
          className="full-span"
          style={{ color: "#4ade80", fontSize: "0.9rem", fontWeight: 600 }}
        >
          ✓ Thank you! Your quote request has been sent. We&apos;ll get back to you shortly.
        </p>
      )}

      {status === "error" && (
        <p
          className="full-span"
          style={{ color: "#f87171", fontSize: "0.9rem", fontWeight: 600 }}
        >
          {errorMessage}
        </p>
      )}
    </form>
  );
}