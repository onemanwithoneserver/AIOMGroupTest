import { motion } from "motion/react";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysCertificationCard } from "../shared";
import {
  medisysCertificationsHeader,
  medisysCertificationsList,
} from "./data";

export default function MedisysCertificationsTablet() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="medisys-certifications"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <VerifiedUserOutlinedIcon
            sx={{ fontSize: 15, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{medisysCertificationsHeader.badge}</span>
        </div>

        <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {medisysCertificationsHeader.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {medisysCertificationsHeader.headlineAccent}
          </span>
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {medisysCertificationsHeader.summaryPills.map((pill) => (
            <span
              key={pill.label}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-[var(--surface-solid)] px-3.5 text-[12px] font-bold text-[#0F172A] shadow-xs ring-1 ring-slate-200/70 dark:text-slate-100 dark:ring-slate-800"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: pill.accent }}
              />
              {pill.label}
            </span>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-5">
          {medisysCertificationsList.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.36, delay: idx * 0.06 }}
            >
              <MedisysCertificationCard cert={cert} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
