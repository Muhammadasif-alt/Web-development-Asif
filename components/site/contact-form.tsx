"use client";

import { useState } from "react";

import { SITE } from "@/lib/site";

/**
 * Contact page form — preview style and fields. No fake backend:
 * submitting opens the visitor's own email app or WhatsApp with the
 * message addressed and filled in. Nothing is stored on this page.
 */

const NEED_OPTIONS = [
  "Web Development — new website",
  "Online store (Shopify / WooCommerce)",
  "Custom web app / platform",
  "SEO & Growth",
  "AI Automation & Agents",
  "Website Rescue — fix & deploy",
  "Maintenance & Support",
  "Something else",
] as const;

const BUDGET_OPTIONS = [
  { value: "custom", label: "Custom budget — enter my own amount" },
  { value: "$199", label: "$199" },
  { value: "$299", label: "$299" },
  { value: "$499", label: "$499" },
  { value: "$799", label: "$799" },
  { value: "$999", label: "$999" },
  { value: "$1,500", label: "$1,500" },
  { value: "$1,500+", label: "$1,500+" },
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState<string>(NEED_OPTIONS[0]);
  const [website, setWebsite] = useState("");
  const [budgetOption, setBudgetOption] = useState<string>("$499");
  const [customBudget, setCustomBudget] = useState("");
  const [message, setMessage] = useState("");

  const budgetLabel =
    budgetOption === "custom"
      ? customBudget.trim()
        ? `Custom — ${customBudget.trim()}`
        : "Custom budget"
      : budgetOption;

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `What I need: ${need}`,
    website.trim() ? `Website: ${website.trim()}` : null,
    `Budget: ${budgetLabel}`,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const subject = `New project enquiry — ${need}${name ? ` from ${name}` : ""}`;
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = `${SITE.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto;
      }}
      aria-label="Get a fixed quote"
    >
      <h3>Get a fixed quote</h3>
      <p className="sub">
        Fill this in, then send it by email or WhatsApp — the message opens ready
        to send in your own app. Nothing is stored on this page.
      </p>

      <div className="form-row">
        <div>
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. John Smith"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </div>
      </div>

      <label htmlFor="contact-need">What do you need?</label>
      <select
        id="contact-need"
        value={need}
        onChange={(e) => setNeed(e.target.value)}
      >
        {NEED_OPTIONS.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>

      <label htmlFor="contact-website">Your website link (optional)</label>
      <input
        id="contact-website"
        type="url"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        placeholder="e.g. https://yourbusiness.com"
        autoComplete="url"
      />

      <label htmlFor="contact-budget">Your budget</label>
      <select
        id="contact-budget"
        value={budgetOption}
        onChange={(e) => setBudgetOption(e.target.value)}
      >
        {BUDGET_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      {budgetOption === "custom" && (
        <>
          <label htmlFor="contact-custom-budget">Your custom amount</label>
          <input
            id="contact-custom-budget"
            value={customBudget}
            onChange={(e) => setCustomBudget(e.target.value)}
            placeholder="e.g. $500 – $1,500, or your own number"
          />
        </>
      )}

      <label htmlFor="contact-message">About your project</label>
      <textarea
        id="contact-message"
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="What does your business do, and what should the website achieve? Links to your current site help too."
      />

      <div className="form-actions">
        <button type="submit" className="btn solid">
          Send via email →
        </button>
        <a
          className="btn wa"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Send on WhatsApp →
        </a>
      </div>
      <p className="note">
        You review the message in your email or WhatsApp app before it sends.
      </p>
    </form>
  );
}
