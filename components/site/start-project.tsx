"use client";

import { useEffect, useMemo, useState } from "react";

import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { Button } from "@/components/ui/button";

/**
 * Start a project — multi-step popup (preview .sp-* style) opened by every
 * "Start a project" / "Get a quote" button on the site. Buttons dispatch a
 * window event; the dialog itself is mounted once in the root layout.
 *
 * Submit is honest: it prepares the full request as a WhatsApp / email
 * message to Asif and the success step asks the client to send it with one
 * tap. Nothing claims the request was received before that tap.
 */

const EVENT = "asif:open-start-project";

export function openStartProject(service?: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { service } }));
}

/**
 * Button that opens the Start a project popup instead of linking away.
 * With no className (or a preview .btn class) it renders a plain preview
 * button; with Tailwind classes it keeps the shadcn Button so existing
 * pages keep their exact look.
 */
export function StartProjectButton({
  service,
  className,
  size,
  variant,
  children,
}: {
  service?: string;
  className?: string;
  size?: React.ComponentProps<typeof Button>["size"];
  variant?: React.ComponentProps<typeof Button>["variant"];
  children: React.ReactNode;
}) {
  if (!className || /(^|\s)btn(\s|$)/.test(className)) {
    return (
      <button
        type="button"
        className={className ?? "btn solid"}
        onClick={() => openStartProject(service)}
      >
        {children}
      </button>
    );
  }
  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={className}
      onClick={() => openStartProject(service)}
    >
      {children}
    </Button>
  );
}

const PLANS = [
  {
    name: "Starter Website",
    detail: "A clean business website — home, services, about and contact pages.",
  },
  {
    name: "Business Website",
    detail: "Bigger site or online store with booking, payments or a client panel.",
  },
  {
    name: "Growth — Website + SEO",
    detail: "Website plus SEO so customers find you on Google and AI search.",
  },
  {
    name: "Custom Project",
    detail: "Something else — tell me the idea and I will scope it honestly.",
  },
] as const;

type Form = {
  name: string;
  email: string;
  phone: string;
  business: string;
  website: string;
  services: string[];
  problem: string;
  plan: string;
  /** "custom" or one of the fixed budget options below */
  budgetOption: string;
  customBudget: string;
};

const EMPTY: Form = {
  name: "",
  email: "",
  phone: "",
  business: "",
  website: "",
  services: [],
  problem: "",
  plan: "",
  budgetOption: "custom",
  customBudget: "",
};

/** Budget dropdown — Custom first, then fixed options from $199 to $1,500+. */
const BUDGET_OPTIONS = [
  { value: "custom", label: "Custom budget — I will write my amount" },
  { value: "$199", label: "$199" },
  { value: "$299", label: "$299" },
  { value: "$499", label: "$499" },
  { value: "$799", label: "$799" },
  { value: "$999", label: "$999" },
  { value: "$1,500", label: "$1,500" },
  { value: "$1,500+", label: "$1,500+" },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STEP_LABELS = ["Information", "Service", "Price"] as const;
const TITLES = [
  "Your information",
  "Service & your project",
  "Plan & budget",
  "Almost done",
] as const;

export function StartProjectDialog() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1); // 1 info, 2 service, 3 price, 4 success
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});

  useEffect(() => {
    const onOpen = (e: Event) => {
      const service = (e as CustomEvent<{ service?: string }>).detail?.service;
      setStep(1);
      setErrors({});
      setForm((f) => ({
        ...f,
        services:
          service && !f.services.includes(service)
            ? [...f.services, service]
            : f.services,
      }));
      setOpen(true);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("sp-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("sp-open");
    };
  }, [open]);

  const set =
    (key: keyof Form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setErrors((err) => ({ ...err, [key]: undefined }));
    };

  const toggleService = (name: string) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(name)
        ? f.services.filter((x) => x !== name)
        : [...f.services, name],
    }));
    setErrors((err) => ({ ...err, services: undefined }));
  };

  const budgetLabel =
    form.budgetOption === "custom"
      ? form.customBudget.trim()
        ? `Custom — ${form.customBudget.trim()}`
        : "Custom budget"
      : form.budgetOption;

  const validateStep = (s: number): boolean => {
    const err: Partial<Record<keyof Form, string>> = {};
    if (s === 1) {
      if (!form.name.trim()) err.name = "Please enter your name.";
      if (!EMAIL_RE.test(form.email.trim()))
        err.email = "Please enter a valid email address.";
      if (form.phone.replace(/\D/g, "").length < 7)
        err.phone = "Please enter your phone / WhatsApp number.";
    }
    if (s === 2) {
      if (form.services.length === 0)
        err.services = "Please tick at least one service.";
      if (form.problem.trim().length < 10)
        err.problem =
          "Tell me a little about your project or problem (at least a sentence).";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const message = useMemo(() => {
    const lines = [
      "New project request — Asif.dev",
      "",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
    ];
    if (form.business.trim()) lines.push(`Business: ${form.business.trim()}`);
    if (form.website.trim()) lines.push(`Website: ${form.website.trim()}`);
    lines.push(
      `Services: ${form.services.join(", ")}`,
      `Plan: ${form.plan || "Not sure yet"}`,
      `Budget: ${budgetLabel}`,
    );
    lines.push("", "Project / problem:", form.problem.trim());
    return lines.join("\n");
  }, [form, budgetLabel]);

  const whatsappHref = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `New project request — ${form.services.join(", ") || "Asif.dev"}`,
  )}&body=${encodeURIComponent(message)}`;

  const submit = () => {
    if (!validateStep(1)) return setStep(1);
    if (!validateStep(2)) return setStep(2);
    setStep(4);
  };

  const field = (
    label: string,
    key: keyof Form,
    input: React.ReactNode,
    opts: { optional?: boolean; full?: boolean } = {},
  ) => (
    <div
      className={`sp-field${opts.full ? " full" : ""}${errors[key] ? " invalid" : ""}`}
    >
      <label htmlFor={`sp-${key}`}>
        {label}
        {opts.optional && <span className="opt"> (optional)</span>}
      </label>
      {input}
      {errors[key] && <p className="sp-err">{errors[key]}</p>}
    </div>
  );

  return (
    <div
      className="sp-overlay"
      hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        className="sp-card"
        role="dialog"
        aria-modal="true"
        aria-label="Start a project"
      >
        <button
          type="button"
          className="sp-close"
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        <div className="sp-head">
          <p className="eyebrow">Start a project</p>
          <h2>{TITLES[step - 1]}</h2>
          <p className="sp-sub">
            {step < 4
              ? "Three quick steps. I reply within 24 hours with a clear plan and a fixed quote."
              : "Your request is ready — send it with one tap below."}
          </p>
        </div>

        {step < 4 && (
          <div className="sp-progress" aria-label={`Step ${step} of 3`}>
            <div className="sp-count">
              <span>
                Step <b>{step}</b> of 3
              </span>
              <span>{STEP_LABELS[step - 1]}</span>
            </div>
            <div className="sp-segs" aria-hidden="true">
              {[1, 2, 3].map((i) => (
                <i key={i} className={i <= step ? "on" : undefined} />
              ))}
            </div>
          </div>
        )}

        <form className="sp-form" onSubmit={(e) => e.preventDefault()}>
          {step === 1 && (
            <div className="sp-step on">
              <div className="sp-grid">
                {field(
                  "Your name *",
                  "name",
                  <input
                    id="sp-name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="e.g. John Smith"
                    autoComplete="name"
                  />,
                )}
                {field(
                  "Email *",
                  "email",
                  <input
                    id="sp-email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@business.com"
                    autoComplete="email"
                  />,
                )}
                {field(
                  "Phone / WhatsApp number *",
                  "phone",
                  <input
                    id="sp-phone"
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+1 555 000 1234"
                    autoComplete="tel"
                  />,
                )}
                {field(
                  "Business name",
                  "business",
                  <input
                    id="sp-business"
                    value={form.business}
                    onChange={set("business")}
                    placeholder="e.g. Smith Landscaping"
                    autoComplete="organization"
                  />,
                  { optional: true },
                )}
                {field(
                  "Website link",
                  "website",
                  <input
                    id="sp-website"
                    type="url"
                    value={form.website}
                    onChange={set("website")}
                    placeholder="https://yourwebsite.com"
                    autoComplete="url"
                  />,
                  { optional: true, full: true },
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="sp-step on">
              <p className="sp-group-label">Which services do you need? *</p>
              <p className="sp-check-note">Tick as many as apply.</p>
              <div className="sp-choices">
                {SERVICES.map((svc) => (
                  <label key={svc.slug} className="sp-choice">
                    <input
                      type="checkbox"
                      checked={form.services.includes(svc.name)}
                      onChange={() => toggleService(svc.name)}
                    />
                    <span className="box">
                      <b>{svc.name}</b>
                      <small>{svc.tagline}</small>
                    </span>
                  </label>
                ))}
              </div>
              {errors.services && (
                <p className="sp-err" style={{ display: "block" }}>
                  {errors.services}
                </p>
              )}
              {field(
                "Your problem / project detail *",
                "problem",
                <textarea
                  id="sp-problem"
                  value={form.problem}
                  onChange={set("problem")}
                  placeholder="e.g. My landscaping website gets no quote requests. I need service pages, a quote form and Google visibility…"
                />,
                { full: true },
              )}
            </div>
          )}

          {step === 3 && (
            <div className="sp-step on">
              <p className="sp-group-label">Choose a plan</p>
              <div className="sp-choices">
                {PLANS.map((p) => (
                  <label key={p.name} className="sp-choice">
                    <input
                      type="radio"
                      name="sp-plan"
                      checked={form.plan === p.name}
                      onChange={() => setForm((f) => ({ ...f, plan: p.name }))}
                    />
                    <span className="box">
                      <b>{p.name}</b>
                      <small>{p.detail}</small>
                    </span>
                  </label>
                ))}
              </div>
              <p className="sp-check-note" style={{ marginTop: 12 }}>
                No fixed price here — you get one fixed quote after I read your
                details.
              </p>
              <div className="sp-grid">
                {field(
                  "Your budget",
                  "budgetOption",
                  <select
                    id="sp-budgetOption"
                    value={form.budgetOption}
                    onChange={set("budgetOption")}
                  >
                    {BUDGET_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>,
                  { optional: true, full: form.budgetOption !== "custom" },
                )}
                {form.budgetOption === "custom" &&
                  field(
                    "Your custom amount",
                    "customBudget",
                    <input
                      id="sp-customBudget"
                      value={form.customBudget}
                      onChange={set("customBudget")}
                      placeholder="e.g. $500 – $1,500, or your own number"
                    />,
                    { optional: true },
                  )}
              </div>

              <div className="sp-summary">
                <h3>Quick summary</h3>
                <dl>
                  <dt>Name</dt>
                  <dd>{form.name.trim() || "—"}</dd>
                  <dt>Services</dt>
                  <dd>{form.services.join(", ") || "Service not chosen"}</dd>
                  {form.website.trim() && (
                    <>
                      <dt>Website</dt>
                      <dd>{form.website.trim()}</dd>
                    </>
                  )}
                  <dt>Plan</dt>
                  <dd>{form.plan || "Not sure yet"}</dd>
                  <dt>Budget</dt>
                  <dd>{budgetLabel}</dd>
                </dl>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="sp-step on">
              <div className="sp-success">
                <div className="sp-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4.5 12.5 L9.5 17.5 L19.5 6.5"
                      stroke="#fff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3>
                  Request ready,{" "}
                  <em>{form.name.trim().split(" ")[0] || "thank you"}!</em>
                </h3>
                <p>
                  Your details are written and ready. Tap one button below to
                  send them to me — WhatsApp is fastest. I reply within{" "}
                  <b>24 hours</b> with a clear plan and a fixed quote.
                </p>
                <div className="sp-send">
                  <a
                    className="btn wa"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Send on WhatsApp →
                  </a>
                  <a className="btn solid" href={mailtoHref}>
                    Send via email →
                  </a>
                </div>
                <p>
                  Prefer to talk first? WhatsApp {SITE.phoneDisplay} ·{" "}
                  {SITE.email}
                </p>
                <button
                  type="button"
                  className="sp-done"
                  onClick={() => setOpen(false)}
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </form>

        {step < 4 && (
          <>
            <p className="sp-note" style={{ marginTop: 22 }}>
              Nothing is stored on this page — you review the message in your
              own app before it sends.
            </p>
            <div className="sp-foot">
              {step > 1 && (
                <button
                  type="button"
                  className="btn ghost sp-back"
                  onClick={() => setStep(step - 1)}
                >
                  ← Back
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  className="btn solid sp-next"
                  onClick={() => validateStep(step) && setStep(step + 1)}
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  className="btn solid sp-submit"
                  onClick={submit}
                >
                  Submit request →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
