import { motion } from "motion/react";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysCertificationCard } from "../shared";
import {
  medisysCertificationsHeader,
  medisysCertificationsList,
} from "./data";

export default function MedisysCertificationsDesktop() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="medisys-certifications"
      className="relative scroll-mt-[68px] overflow-hidden border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#0F766E]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#1D4ED8]/8 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div className="max-w-[680px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
              <VerifiedUserOutlinedIcon
                sx={{ fontSize: 15, color: "#0F766E" }}
                aria-hidden="true"
              />
              <span>{medisysCertificationsHeader.badge}</span>
            </div>

            <h2 className="mt-3.5 font-display text-[clamp(30px,3.1vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {medisysCertificationsHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {medisysCertificationsHeader.headlineAccent}
              </span>
            </h2>
          </div>

          <div className="flex max-w-[440px] flex-wrap justify-end gap-2">
            {medisysCertificationsHeader.summaryPills.map((pill) => (
              <motion.span
                key={pill.label}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                className="inline-flex min-h-[34px] items-center gap-2 rounded-full bg-[var(--surface-solid)] px-3.5 text-[12px] font-bold text-[#0F172A] shadow-xs ring-1 ring-slate-200/70 dark:text-slate-100 dark:ring-slate-800"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: pill.accent }}
                />
                {pill.label}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* 2 Cards Per Row with Matching Border & Icon Colors */}
        <div className="mt-10 grid grid-cols-2 gap-6">
          {medisysCertificationsList.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.42, delay: idx * 0.07, ease: "easeOut" }}
            >
              <MedisysCertificationCard cert={cert} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
