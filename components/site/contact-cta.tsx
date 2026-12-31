"use client";

import { useMemo, useState } from "react";

import { SITE } from "@/lib/site";
import { openStartProject } from "@/components/site/start-project";

/**
 * Quote form band — preview style, shown at the foot of every page.
 * Left: START A PROJECT heading + three check points. Right: white quote
 * form. Submit is honest: the buttons open a ready-to-send email / WhatsApp
 * message in the visitor's own app — nothing is stored or claimed sent here.
 *
 * `title`/`text` props kept for existing pages; defaults are the preview copy.
 */

const SERVICE_OPTIONS = [
  "Web Development",
  "SEO",
  "AI Automation",
  "Website Rescue",
  "Maintenance & Support",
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

const CHECK_POINTS = [
  "Fixed quote before any work starts",
  "Reply within 24 hours, every enquiry",
  "You own your website, domain and accounts",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactCta({
  title,
  text = "Tick the services you need, add your website link if you have one, and pick a budget from $199 — or enter your own custom amount. Your message opens ready to send on WhatsApp or email.",
}: {
  title?: string;
  text?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [budgetOption, setBudgetOption] = useState<string>("custom");
  const [customBudget, setCustomBudget] = useState("");
  const [about, setAbout] = useState("");
  const [error, setError] = useState("");

  const toggleService = (s: string) =>
    setServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  const budgetLabel =
    budgetOption === "custom"
      ? customBudget.trim()
        ? `Custom — ${customBudget.trim()}`
        : "Custom budget"
      : budgetOption;

  const message = useMemo(() => {
    const lines = [
      "Quote request — Asif.dev",
      "",
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
    ];
    if (website.trim()) lines.push(`Website: ${website.trim()}`);
    lines.push(
      `Services: ${services.join(", ") || "Not ticked yet"}`,
      `Budget: ${budgetLabel}`,
    );
    if (about.trim()) lines.push("", "About the project:", about.trim());
    return lines.join("\n");
  }, [name, email, website, services, budgetLabel, about]);

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Quote request — ${services.join(", ") || "Asif.dev"}`,
  )}&body=${encodeURIComponent(message)}`;
  const whatsappHref = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  const validate = (e: React.MouseEvent) => {
    if (!name.trim()) {
      e.preventDefault();
      setError("Please enter your name first.");
    } else if (!EMAIL_RE.test(email.trim())) {
      e.preventDefault();
      setError("Please enter a valid email address so I can reply.");
    } else if (services.length === 0) {
      e.preventDefault();
      setError("Please tick at least one service.");
    } else {
      setError("");
    }
  };

  return (
    <section className="quote-band">
      <div className="wrap quote-grid">
        <div>
          <p className="eyebrow">Start a project</p>
          <h2>
            {title ?? (
              <>
                Get a fixed quote <em>within 24 hours</em>
              </>
            )}
          </h2>
          <p className="q-lead">{text}</p>
          <ul className="quote-points">
            {CHECK_POINTS.map((p) => (
              <li key={p}>
                <i aria-hidden="true">✓</i>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <form
          className="qform"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Request your quote"
        >
          <h3>Request your quote</h3>
          <p className="sub">
            Nothing is stored on this page — you review the message in your own
            app before it sends.
          </p>

          <div className="form-row">
            <div>
              <label htmlFor="q-name">Your name</label>
              <input
                id="q-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Smith"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="q-email">Your email</label>
              <input
                id="q-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
              />
            </div>
          </div>

          <label htmlFor="q-website">Your website link (optional)</label>
          <input
            id="q-website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="e.g. https://yourwebsite.com"
            autoComplete="url"
          />

          <label>Which services do you need? (tick all that apply)</label>
          <div className="q-checks">
            {SERVICE_OPTIONS.map((s) => (
              <label key={s}>
                <input
                  type="checkbox"
                  checked={services.includes(s)}
                  onChange={() => toggleService(s)}
                />
                {s}
              </label>
            ))}
          </div>

          <label htmlFor="q-budget">Your budget</label>
          <select
            id="q-budget"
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
              <label htmlFor="q-custom-budget">Your custom amount</label>
              <input
                id="q-custom-budget"
                value={customBudget}
                onChange={(e) => setCustomBudget(e.target.value)}
                placeholder="e.g. $500 – $1,500, or your own number"
              />
            </>
          )}

          <label htmlFor="q-about">About your project</label>
          <textarea
            id="q-about"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="What does your business do, and what should change?"
          />

          {error && (
            <p className="note" role="alert" style={{ color: "#b3261e" }}>
              {error}
            </p>
          )}

          <div className="form-actions">
            <a className="btn solid" href={mailtoHref} onClick={validate}>
              Send via email →
            </a>
            <a
              className="btn wa"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={validate}
            >
              Send on WhatsApp →
            </a>
          </div>

          <p className="note">
            Prefer the guided version?{" "}
            <button
              type="button"
              onClick={() => openStartProject()}
              className="cursor-pointer bg-transparent font-extrabold text-[#00575d] hover:underline"
            >
              Open the 3-step project form
            </button>
          </p>
        </form>
      </div>
    </section>
  );
}
