import Image from "next/image";
import type { ReactNode } from "react";

/** Inner-page hero: real background image, light teal overlay, clear headline. */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-teal-deep">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover brightness-125 saturate-[1.15]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,78,84,0.74)_0%,rgba(0,129,135,0.52)_48%,rgba(0,129,135,0.18)_100%)]"
      />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <p className="flex items-center gap-3 text-sm font-bold tracking-[0.2em] text-mint-light uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-mint-light" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,78,84,0.55)] lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 [text-shadow:0_1px_12px_rgba(0,78,84,0.6)] lg:text-xl">
          {text}
        </p>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
