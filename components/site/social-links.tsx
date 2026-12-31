import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";

import { SOCIALS } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof FaFacebookF> = {
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  GitHub: FaGithub,
};

/** Social profile icon buttons — new tab, labelled for screen readers. */
export function SocialLinks({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      {SOCIALS.map((s) => {
        const Icon = ICONS[s.label];
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Asif Rao on ${s.label}`}
            title={s.label}
            className={cn(
              "flex size-11 items-center justify-center rounded-full border transition-colors",
              dark
                ? "border-white/25 text-white hover:border-mint hover:bg-mint hover:text-teal-deep"
                : "border-teal/25 text-teal hover:border-mint hover:bg-mint hover:text-teal-deep",
            )}
          >
            {Icon ? <Icon className="size-[18px]" aria-hidden="true" /> : s.label}
          </a>
        );
      })}
    </div>
  );
}
