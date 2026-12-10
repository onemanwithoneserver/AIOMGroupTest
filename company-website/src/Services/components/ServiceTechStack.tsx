import { motion } from "motion/react";
import {
  TechBrandLogo,
  type TechLogoKey,
} from "../../components/three/TechBrandLogos";

interface ServiceTechStackItem {
  label: string;
  logo: TechLogoKey;
  brandColor: string;
}

interface ServiceTechStackProps {
  techStack: ServiceTechStackItem[];
  accentColor: string;
  reducedMotion: boolean;
}

export default function ServiceTechStack({
  techStack,
  accentColor,
  reducedMotion,
}: ServiceTechStackProps) {
  return (
    <ul
      aria-label="Technology stack"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {techStack.map((item, index) => (
        <motion.li
          key={`${item.logo}-${item.label}`}
          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.6 }}
          transition={{ duration: 0.35, delay: reducedMotion ? 0 : index * 0.04 }}
          style={{ borderColor: `${item.brandColor}38` }}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border bg-white/75 px-3 text-[11px] font-semibold text-[#334155] shadow-sm dark:bg-slate-900/70 dark:text-slate-200"
        >
          <span
            className="grid h-5 w-5 place-items-center rounded-full bg-white dark:bg-slate-800"
            style={{ boxShadow: `0 0 0 1px ${accentColor}22` }}
          >
            <TechBrandLogo id={item.logo} className="h-3.5 w-3.5" />
          </span>
          <span>{item.label}</span>
        </motion.li>
      ))}
    </ul>
  );
}
