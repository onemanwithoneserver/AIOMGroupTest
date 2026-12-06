import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";

interface RotatingCtaTitleProps {
  prefix: string;
  suffixes: readonly string[];
  intervalMs?: number;
  className?: string;
}

export function RotatingCtaTitle({
  prefix,
  suffixes,
  intervalMs = 3400,
  className = "",
}: RotatingCtaTitleProps) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || suffixes.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % suffixes.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, reducedMotion, suffixes.length]);

  const activeSuffix = suffixes[index] ?? suffixes[0] ?? "";

  if (reducedMotion) {
    return (
      <h3 className={className}>
        {prefix} {suffixes[0]}
      </h3>
    );
  }

  return (
    <h3 className={className} aria-live="polite">
      <span>{prefix} </span>
      <span className="inline-block overflow-hidden align-bottom">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeSuffix}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block bg-[linear-gradient(90deg,#FFFFFF_0%,#5EEAD4_100%)] bg-clip-text text-transparent"
          >
            {activeSuffix}
          </motion.span>
        </AnimatePresence>
      </span>
    </h3>
  );
}
