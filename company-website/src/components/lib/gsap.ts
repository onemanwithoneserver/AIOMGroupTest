import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, Flip, ScrollToPlugin, Observer);
    registered = true;
  }
}

/** Runs animations inside a GSAP v3 matchMedia block that auto-skips when reduced motion is preferred. */
export function runReducedMotionSafeGsap(
  setup: (mm: gsap.MatchMedia) => void
): gsap.MatchMedia {
  ensureGsapRegistered();
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    setup(mm);
  });
  return mm;
}

export { Flip, gsap, Observer, ScrollToPlugin, ScrollTrigger };
