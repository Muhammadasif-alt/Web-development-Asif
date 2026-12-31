"use client";

import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";

import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/**
 * Contact form with no fake backend: submitting opens the visitor's own
 * email app with the message addressed and filled in, or sends the same
 * text over WhatsApp. Nothing is silently dropped.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICES[0].name);
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
    budget ? `Budget: ${budget}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const subject = `New project enquiry — ${service}${name ? ` from ${name}` : ""}`;
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = `${SITE.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;

  const labelClass = "block text-sm font-semibold text-teal";
  const fieldClass = "mt-2 h-12 bg-white text-base";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto;
      }}
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Your name</label>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Smith"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Your email</label>
          <Input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-service" className={labelClass}>What do you need?</label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 mt-2 h-12 w-full rounded-md border bg-white px-3 text-base shadow-xs outline-none focus-visible:ring-[3px]"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-budget" className={labelClass}>
            Rough budget <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. $1,000–$2,500"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>Tell me about the project</label>
        <Textarea
          id="contact-message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What you want to build, your timeline, and anything I should know…"
          className="mt-2 bg-white text-base"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" className="h-12 flex-1 bg-teal text-base font-bold text-white hover:bg-teal-deep">
          <Send /> Send by email
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-12 flex-1 border-teal/25 bg-white text-base font-semibold text-teal hover:bg-mist"
        >
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle /> Send on WhatsApp
          </a>
        </Button>
      </div>
      <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
        <Mail className="mt-0.5 size-4 shrink-0 text-mint" />
        Sending opens your own email app or WhatsApp with the message filled in —
        nothing is stored on this site. I reply within 24 hours.
      </p>
    </form>
  );
}
