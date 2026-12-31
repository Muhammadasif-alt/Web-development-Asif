import { ArrowRight, Mail, MessageCircle } from "lucide-react";

import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { StartProjectButton } from "@/components/site/start-project";

/** Closing call to action used at the foot of home, services and work pages. */
export function ContactCta({
  title = "Let's start your project",
  text = "Tell me what you want to build and I'll reply within 24 hours with a clear plan and a fixed quote. No obligation — just an honest next step.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-teal-gradient-deep">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-mint-light uppercase">
              Open for new projects
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          </div>
          <div className="flex flex-col gap-3">
            <StartProjectButton size="lg" className="h-12 bg-white text-base font-bold text-teal-deep hover:bg-mint-soft">Start a project <ArrowRight /></StartProjectButton>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-white/30 bg-transparent text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <a href={`mailto:${SITE.email}`}>
                <Mail /> {SITE.email}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-white/30 bg-transparent text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> WhatsApp {SITE.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
