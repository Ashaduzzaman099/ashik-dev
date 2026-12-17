
"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => {
  lenis?.scrollTo(0, {
    duration: 6,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
}}
      className="group inline-flex w-fit items-center gap-2 rounded-md text-xs font-medium text-muted-foreground transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      Back to top
      <ArrowUp
        size={14}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-1"
      />
    </button>
  );
}
