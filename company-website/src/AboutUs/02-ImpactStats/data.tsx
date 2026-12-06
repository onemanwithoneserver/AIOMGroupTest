import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { impactStats } from "../../components/data/siteData";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";

export const impactStatsHeader = {
  badge: "MEASURABLE IMPACT",
  title: "Proven Scale Across Enterprises & Healthcare",
};

export function AnimatedStatValue({ raw }: { raw: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const hasRunRef = useRef(false);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reducedMotion = useReducedMotion();

  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const hasNum = Boolean(match);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals =
    match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(raw);

  useEffect(() => {
    if (!inView || reducedMotion || !hasNum || hasRunRef.current) return;
    hasRunRef.current = true;
    let raf = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = eased * target;
      const formatted =
        decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      setDisplay(`${formatted}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(raw);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, hasNum, target, decimals, suffix, raw]);

  return (
    <div
      ref={ref}
      className="font-display text-[clamp(40px,3.8vw,54px)] font-bold leading-none tracking-[-0.02em] text-[#5EEAD4]"
    >
      {display}
    </div>
  );
}

export { impactStats };
