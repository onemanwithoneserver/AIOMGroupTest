import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  accent?: string;
}

/**
 * Interactive 3D Perspective Tilt Card with Cursor-Following Specular Glare
 */
export default function TiltCard({
  children,
  className = "",
  accent = "#2563eb",
}: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 26 });
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);

  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, ${accent}1c, transparent 70%)`;

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    mouseX.set(px);
    mouseY.set(py);
    glareX.set(px * 100);
    glareY.set(py * 100);
  }

  function handleLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      style={{
        perspective: 900,
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative ${className}`}
    >
      {!reducedMotion && (
        <motion.div
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
}
