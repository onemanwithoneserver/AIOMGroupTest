import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface GlassSpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  dark?: boolean;
  lift?: number;
  onClick?: () => void;
}

export function GlassSpotlightCard({
  children,
  className = "",
  style,
  dark = false,
  lift = -4,
  onClick,
}: GlassSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      whileHover={reducedMotion ? undefined : { y: lift }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`${dark ? "liquid-glass-dark" : "liquid-glass"} glass-spotlight rounded-[8px] ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className = "",
  offset = 22,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
