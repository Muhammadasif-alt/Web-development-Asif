"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** `onLight` keeps the button dark-on-white for the always-white navbar. */
export function ThemeToggle({ onLight = false }: { onLight?: boolean }) {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false
  );

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light / dark theme"
      className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${
        onLight
          ? "bg-neutral-100 text-neutral-800 hover:bg-neutral-200"
          : "bg-neutral-900/8 text-neutral-800 backdrop-blur-sm hover:bg-neutral-900/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
      }`}
    >
      {!dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
