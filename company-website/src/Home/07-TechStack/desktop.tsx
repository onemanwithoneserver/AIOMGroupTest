import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { techStackGroups, techStackHeader } from "./data";

export default function TechStackDesktop() {
  return (
    <section id="tech-stack" className="bg-white py-24 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#0E7490]" aria-hidden="true" />
            <span>{techStackHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(36px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {techStackHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {techStackHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {techStackHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-4 gap-6">
          {techStackGroups.map((group, idx) => (
            <ScrollReveal key={group.id} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col rounded-[24px] border border-[#E1E9F5] bg-[#F7FAFE] p-6 transition-colors duration-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em]" style={{ color: group.color }}>
                  {group.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.chips.map((chip) => (
                    <span
                      key={chip}
                      style={{ borderColor: group.chipBorder }}
                      className="inline-flex min-h-[34px] items-center rounded-full border bg-white px-3.5 py-1 text-[13px] font-medium text-[#111827] dark:bg-slate-800 dark:text-slate-100"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
