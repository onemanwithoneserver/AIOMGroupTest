import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { heroData, robotSquad } from "../../components/data/siteData";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";

export { heroData, robotSquad };

export function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRunRef = useRef(false);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const hasNumber = Boolean(match);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!inView || reducedMotion || !hasNumber || hasRunRef.current) return;
    hasRunRef.current = true;
    let raf = 0;
    const duration = 900;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.max(1, Math.round(eased * target)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setCount(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, hasNumber, target]);

  return <span ref={ref}>{hasNumber ? `${count}${suffix}` : value}</span>;
}
