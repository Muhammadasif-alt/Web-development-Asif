"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * Start a project — multi-step popup opened by every "Start a project" /
 * "Get a quote" button on the site. Buttons dispatch a window event; the
 * dialog itself is mounted once in the root layout.
 *
 * Submit is honest: it prepares the full request as a WhatsApp / email
 * message to Asif and the success step asks the client to send it with one
 * tap. Nothing claims the request was received before that tap.
 */

const EVENT = "asif:open-start-project";

export function openStartProject(service?: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { service } }));
}

/** Button that opens the Start a project popup instead of linking away. */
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

  const set = (key: keyof Form) => (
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
      if (!EMAIL_RE.test(form.email.trim())) err.email = "Please enter a valid email address.";
      if (form.phone.replace(/\D/g, "").length < 7)
        err.phone = "Please enter your phone / WhatsApp number.";
    }
    if (s === 2) {
      if (form.services.length === 0)
        err.services = "Please tick at least one service.";
      if (form.problem.trim().length < 10)
        err.problem = "Tell me a little about your project or problem (at least a sentence).";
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
    optional = false,
  ) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-teal-deep">
        {label}
        {optional && <span className="font-medium text-muted-foreground"> (optional)</span>}
      </span>
      {input}
      {errors[key] && <span className="mt-1 block text-sm font-medium text-red-600">{errors[key]}</span>}
    </label>
  );

  const inputCls = "h-11 bg-white text-base";
  const titles = ["Your information", "Service & your project", "Plan & budget", "Almost done"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="[&_[data-slot=dialog-close]]:text-white [&_[data-slot=dialog-close]]:opacity-90 max-h-[100dvh] w-full max-w-[calc(100%-1.5rem)] overflow-y-auto rounded-2xl p-0 sm:max-w-xl">
        {/* Header band */}
        <div className="bg-teal-gradient-deep px-6 pt-6 pb-5 text-white sm:px-8">
          <DialogHeader className="text-left">
            <p className="text-xs font-bold tracking-[0.2em] text-mint-light uppercase">
              Start a project
            </p>
            <DialogTitle className="text-2xl font-extrabold tracking-tight text-white">
              {titles[step - 1]}
            </DialogTitle>
            <DialogDescription className="text-white/75">
              {step < 4
                ? "Three quick steps. I reply within 24 hours with a clear plan and a fixed quote."
                : "Your request is ready — send it with one tap below."}
            </DialogDescription>
          </DialogHeader>
          {step < 4 && (
            <div className="mt-4" aria-label={`Step ${step} of 3`}>
              <div className="flex items-center justify-between text-xs font-bold text-white/80">
                <span>Step {step} of 3</span>
                <span>{["Information", "Service", "Price"][step - 1]}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-mint-light transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          {step === 1 && (
            <div className="grid gap-4">
              {field("Your name *", "name",
                <Input className={inputCls} value={form.name} onChange={set("name")} placeholder="e.g. John Smith" autoComplete="name" />)}
              {field("Email *", "email",
                <Input className={inputCls} type="email" value={form.email} onChange={set("email")} placeholder="you@business.com" autoComplete="email" />)}
              {field("Phone / WhatsApp number *", "phone",
                <Input className={inputCls} type="tel" value={form.phone} onChange={set("phone")} placeholder="+1 555 000 1234" autoComplete="tel" />)}
              {field("Business name", "business",
                <Input className={inputCls} value={form.business} onChange={set("business")} placeholder="e.g. Smith Landscaping" autoComplete="organization" />, true)}
              {field("Website link", "website",
                <Input className={inputCls} type="url" value={form.website} onChange={set("website")} placeholder="https://yourwebsite.com" autoComplete="url" />, true)}
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4">
              <div>
                <p className="mb-1.5 text-sm font-bold text-teal-deep">
                  Which services do you need? *
                  <span className="font-medium text-muted-foreground"> (tick as many as apply)</span>
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {SERVICES.map((svc) => {
                    const checked = form.services.includes(svc.name);
                    return (
                      <label
                        key={svc.slug}
                        className={cn(
                          "flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 transition-colors",
                          checked
                            ? "border-teal bg-mint-soft"
                            : "border-border bg-white hover:border-mint-light",
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(svc.name)}
                          className="mt-1 size-5 shrink-0 accent-[#008187]"
                        />
                        <span>
                          <span className="block font-extrabold tracking-tight text-teal-deep">{svc.name}</span>
                          <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{svc.tagline}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.services && (
                  <span className="mt-1 block text-sm font-medium text-red-600">{errors.services}</span>
                )}
              </div>
              {field("Your problem / project detail *", "problem",
                <Textarea
                  className="min-h-32 bg-white text-base"
                  value={form.problem}
                  onChange={set("problem")}
                  placeholder="e.g. My landscaping website gets no quote requests. I need service pages, a quote form and Google visibility…"
                />)}
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4">
              <div>
                <p className="mb-2 text-sm font-bold text-teal-deep">Choose a plan</p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PLANS.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, plan: p.name }))}
                      className={cn(
                        "rounded-xl border-2 p-4 text-left transition-colors",
                        form.plan === p.name
                          ? "border-teal bg-mint-soft"
                          : "border-border bg-white hover:border-mint-light",
                      )}
                      aria-pressed={form.plan === p.name}
                    >
                      <span className="block font-extrabold tracking-tight text-teal-deep">{p.name}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted-foreground">{p.detail}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  No fixed price here — you get one fixed quote after I read your details.
                </p>
              </div>
              {field("Your budget", "budgetOption",
                <select
                  value={form.budgetOption}
                  onChange={set("budgetOption")}
                  className="h-11 w-full rounded-md border border-input bg-white px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {BUDGET_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>, true)}
              {form.budgetOption === "custom" &&
                field("Your custom amount", "customBudget",
                  <Input className={inputCls} value={form.customBudget} onChange={set("customBudget")} placeholder="e.g. $500 – $1,500, or your own number" inputMode="text" />, true)}

              <div className="rounded-xl bg-mist p-4 text-sm leading-relaxed">
                <p className="font-extrabold tracking-tight text-teal-deep">Quick summary</p>
                <p className="mt-1 text-muted-foreground">
                  {form.name || "—"} · {form.services.join(", ") || "Service not chosen"}
                  {form.website.trim() ? ` · ${form.website.trim()}` : ""}
                  {form.plan ? ` · ${form.plan}` : ""}
                  {` · Budget ${budgetLabel}`}
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <CheckCircle2 className="mx-auto size-16 text-teal" />
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-teal-deep">
                Request ready, {form.name.trim().split(" ")[0] || "thank you"}!
              </h3>
              <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted-foreground">
                Your details are written and ready. Tap one button below to send
                them to me — WhatsApp is fastest. I reply within 24 hours with a
                clear plan and a fixed quote.
              </p>
              <div className="mt-6 grid gap-3">
                <Button asChild size="lg" className="h-12 bg-teal-gradient text-base font-bold text-white hover:opacity-90">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle /> Send on WhatsApp
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 border-teal/30 text-base font-bold text-teal hover:bg-mist hover:text-teal">
                  <a href={mailtoHref}>
                    <Mail /> Send by email
                  </a>
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Prefer to talk first? WhatsApp {SITE.phoneDisplay} · {SITE.email}
              </p>
            </div>
          )}

          {step < 4 && (
            <div className="mt-6 flex items-center justify-between gap-3">
              {step > 1 ? (
                <Button type="button" variant="outline" size="lg" className="h-11 border-teal/30 font-bold text-teal hover:bg-mist hover:text-teal" onClick={() => setStep(step - 1)}>
                  <ArrowLeft /> Back
                </Button>
              ) : (
                <span />
              )}
              {step < 3 ? (
                <Button
                  type="button"
                  size="lg"
                  className="h-11 bg-teal-gradient px-6 font-bold text-white hover:opacity-90"
                  onClick={() => validateStep(step) && setStep(step + 1)}
                >
                  Next <ArrowRight />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  className="h-11 bg-teal-gradient px-6 font-bold text-white hover:opacity-90"
                  onClick={submit}
                >
                  <Send /> Submit request
                </Button>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
