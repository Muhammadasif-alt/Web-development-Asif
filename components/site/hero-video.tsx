"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background video (Asif's own hero videos in public/).
 * Muted, looping, autoplay. Client component so the muted DOM
 * property is forced for mobile autoplay.
 */
export function HeroVideo({
  src,
  poster,
  className = "object-center",
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const play = () => {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    play();
    v.addEventListener("canplay", play);
    v.addEventListener("ended", play);
    return () => {
      v.removeEventListener("canplay", play);
      v.removeEventListener("ended", play);
    };
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${className}`}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
