import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { ensureGsapRegistered, gsap } from "../lib/gsap";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      ensureGsapRegistered();

      gsap.fromTo(
        containerRef.current,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            end: "bottom 4%",
            toggleActions: "restart reset restart reset",
          },
        }
      );
    },
    { scope: containerRef, dependencies: [reducedMotion, delay, y] }
  );

  return (
    <div ref={containerRef} data-sr-skip="true" className={className}>
      {children}
    </div>
  );
}
