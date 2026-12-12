import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { gsap, runReducedMotionSafeGsap } from "../../components/lib/gsap";

/**
 * Orchestrated one-shot GSAP v3 entrance animation for platform heroes.
 * Plays once on mount (instead of ScrollTrigger "play reset play reset") so
 * above-the-fold hero content stays visible when scrolling back up.
 */
export function usePlatformHeroEntrance(
  heroRef: React.RefObject<HTMLElement | null>,
  staggerSelector: string
) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      const mm = runReducedMotionSafeGsap(() => {
        gsap.from(staggerSelector, {
          autoAlpha: 0,
          y: 14,
          duration: 0.48,
          stagger: 0.055,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });
      });
      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [reducedMotion, staggerSelector] }
  );
}
