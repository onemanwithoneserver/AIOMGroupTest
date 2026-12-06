import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  industriesHeader,
  industriesServed,
  IndustryOutlineIcon,
} from "./data";

export default function IndustriesDesktop() {
  return (
    <section
      id="industries"
      className="border-y border-[#E1E9F5] bg-[#F4F8FD] py-24 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{industriesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(36px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {industriesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {industriesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {industriesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-6">
          {industriesServed.map((item, idx) => (
            <ScrollReveal key={item.id} delay={(idx % 3) * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col rounded-[24px] border border-[#E1E9F5] bg-white p-7 transition-colors duration-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-2xl border border-[#E1E9F5]/80 dark:border-slate-700/70"
                  style={{ backgroundColor: item.bgTint }}
                >
                  <IndustryOutlineIcon icon={item.icon} color={item.color} />
                </div>

                <h3 className="mt-5 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
                  {item.desc}
                </p>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
