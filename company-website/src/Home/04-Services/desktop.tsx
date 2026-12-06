import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  handleServiceInquiry,
  serviceOfferings,
  ServiceOutlineIcon,
  servicesHeader,
} from "./data";

export default function ServicesDesktop() {
  return (
    <section id="services" className="bg-white py-24 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{servicesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(36px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {servicesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {servicesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {servicesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-4 gap-6">
          {serviceOfferings.map((service, idx) => (
            <ScrollReveal key={service.id} delay={(idx % 4) * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col rounded-[24px] border border-[#E1E9F5] bg-[#F7FAFE] p-6 transition-colors duration-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-2xl border border-[#E1E9F5]/80 dark:border-slate-700/70"
                  style={{ backgroundColor: service.bgTint }}
                >
                  <ServiceOutlineIcon icon={service.icon} color={service.color} />
                </div>

                <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                  {service.desc}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E1E9F5] pt-4 text-[13.5px] font-medium text-[#111827] dark:border-slate-800 dark:text-slate-200">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <a
                    href={service.link}
                    onClick={(e) => handleServiceInquiry(e, service.title)}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-bold text-[#1D4ED8] transition-colors hover:text-[#0F766E] dark:text-sky-400"
                  >
                    <span>Get the Service</span>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
