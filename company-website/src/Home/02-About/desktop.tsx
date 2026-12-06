import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import { aboutData, aboutPillars } from "./data";

export default function AboutDesktop() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7FAFE] py-20 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#38BDF8]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#2DD4BF]/16 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="liquid-glass rounded-[8px] p-9">
          <div className="grid grid-cols-[1.05fr_0.95fr] items-start gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
                <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                <span>{aboutData.badge}</span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(38px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
                <span className="block">{aboutData.headlineLead}</span>
                <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                  {aboutData.headlineAccent}
                </span>
              </h2>
            </div>

            <div className="space-y-4 pt-1">
              <p className="text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
                {aboutData.paragraph1}
              </p>
              <p className="text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
                {aboutData.paragraph2}
              </p>
              <div>
                <a
                  href={aboutData.linkHref}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-bold text-[#1D4ED8] transition-colors hover:text-[#0F766E] dark:text-sky-400"
                >
                  <span>{aboutData.linkLabel}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid grid-cols-3 gap-6">
          {aboutPillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="group liquid-glass flex h-full flex-col rounded-[8px] p-7"
              >
                <Icon3D name={pillar.icon} size={46} />
                <h3 className="mt-5 font-display text-[19px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
                  {pillar.desc}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.14}>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="group liquid-glass mt-6 flex items-center justify-between gap-5 rounded-[8px] px-7 py-5"
          >
            <div className="flex items-center gap-4">
              <Icon3D name="shield" size={44} />
              <div>
                <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-white">
                  {aboutData.securityTitle}
                </h3>
                <p className="mt-0.5 text-[14.5px] text-[#334155] dark:text-slate-200">
                  {aboutData.securityDesc}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {aboutData.securityTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/95 px-4 text-[13px] font-bold text-[#0F766E] shadow-xs dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
