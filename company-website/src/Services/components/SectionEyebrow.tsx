import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";

interface SectionEyebrowProps {
  children: string;
  className?: string;
}

export default function SectionEyebrow({
  children,
  className = "text-[11px] tracking-[0.14em]",
}: SectionEyebrowProps) {
  const reducedMotion = useReducedMotion();

  return (
    <p
      className={`inline-flex items-center gap-2.5 font-bold uppercase text-[#1D4ED8] dark:text-sky-300 ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={reducedMotion ? undefined : { width: 0, opacity: 0 }}
        animate={reducedMotion ? { width: 28, opacity: 1 } : { width: 0, opacity: 0 }}
        whileInView={{ width: 28, opacity: 1 }}
        viewport={{ amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="block h-[2px] rounded-full bg-[linear-gradient(90deg,#3B82F6,#14B8A6)]"
      />
      <motion.span
        initial={reducedMotion ? undefined : { opacity: 0, x: -8 }}
        animate={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ amount: 0.6 }}
        transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.15 }}
      >
        {children}
      </motion.span>
    </p>
  );
}
