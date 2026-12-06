import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import {
  aboutCtaBanner,
  certificationsHeader,
  certificationsList,
  type CertificationsProps,
} from "./data";

export default function CertificationsDesktop({
  onNavigate,
}: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="flex items-end justify-between gap-10">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" aria-hidden="true" />
              <span>{certificationsHeader.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {certificationsHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {certificationsHeader.headlineAccent}
              </span>
            </h2>

            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
              {certificationsHeader.subtitle}
            </p>
          </div>

          <div className="flex max-w-[440px] flex-wrap justify-end gap-2">
            {certificationsHeader.summaryPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-[#F7FAFE] px-3.5 text-[12.5px] font-bold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-3 gap-6">
          {certificationsList.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="liquid-glass flex h-full flex-col rounded-[10px] p-7"
                style={{ borderTopWidth: "2px", borderTopColor: cert.accent }}
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon3D name={cert.icon} size={44} />
                  <span
                    className="rounded-full px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.06em]"
                    style={{
                      backgroundColor: `${cert.accent}14`,
                      color: cert.accent,
                    }}
                  >
                    {cert.code}
                  </span>
                </div>

                <div className="mt-4 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {cert.category}
                </div>
                <h3 className="mt-1 font-display text-[19px] font-bold tracking-[-0.015em] text-[#0F172A] dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#334155] dark:text-slate-200">
                  {cert.desc}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#CBD5E1]/75 bg-white/90 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <ScrollReveal delay={0.14}>
          <div className="mt-12 overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-9 text-white shadow-xl">
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="shrink-0">
                  <Icon3D name="mail" size={50} />
                </div>
                <div className="max-w-[660px]">
                  <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    {aboutCtaBanner.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                    {aboutCtaBanner.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#E2E8F0]">
                    {aboutCtaBanner.description}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-3">
                <div className="flex items-center gap-3">
                  <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate("contact");
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-bold text-[#0F172A] shadow-md transition-colors hover:bg-[#F1F5F9]"
                  >
                    <span>{aboutCtaBanner.primaryLabel}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </motion.a>

                  <a
                    href="#services"
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate("home", "#services");
                    }}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    {aboutCtaBanner.secondaryLabel}
                  </a>
                </div>

                <a
                  href={`mailto:${aboutCtaBanner.email}`}
                  className="text-[13px] font-semibold text-[#99F6E4] hover:underline"
                >
                  {aboutCtaBanner.email} · {aboutCtaBanner.website}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
