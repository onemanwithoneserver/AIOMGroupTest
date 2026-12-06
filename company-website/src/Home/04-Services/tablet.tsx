import { motion } from "motion/react";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import CheckIcon from "@mui/icons-material/Check";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import {
  exactServiceCards,
  handleServiceInquiry,
  servicesHeader,
} from "./data";

export default function ServicesTablet() {
  return (
    <section id="services" className="bg-white py-20 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[900px] px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <SettingsOutlinedIcon
              sx={{ fontSize: 16, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{servicesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[40px] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {servicesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {servicesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {servicesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-5">
          {exactServiceCards.map((service, idx) => (
            <ScrollReveal key={service.id} delay={(idx % 2) * 0.06}>
              <motion.a
                href={service.href}
                onClick={(e) => handleServiceInquiry(e, service.title)}
                whileHover={{ y: -5 }}
                className="group liquid-glass relative flex h-full flex-col items-start overflow-hidden rounded-[8px] border border-[#e2e8f0] p-6 pb-[66px] dark:border-white/15"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: service.topGradient }}
                />

                <div className="mb-3.5 flex items-center gap-3.5">
                  <Icon3D name={service.icon} size={30} />
                  <h4 className="font-display text-[18px] font-bold leading-snug text-[#111827] dark:text-[var(--text)]">
                    {service.title}
                  </h4>
                </div>

                <p className="text-[14px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-secondary)]">
                  {service.desc}
                </p>

                <ul className="mt-4 mb-5 flex flex-col gap-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-[0.875rem] font-medium text-[#334155] dark:text-slate-300"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-[#2563EB] dark:bg-blue-600/20 dark:text-blue-300">
                        <CheckIcon sx={{ fontSize: 13 }} aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="absolute right-5 bottom-5 z-10 flex h-9 items-center justify-center rounded-full border border-[#E1E9F5] bg-white/90 px-3.5 text-[#2563EB] shadow-sm transition-colors group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white dark:border-slate-700 dark:bg-slate-800/90 dark:text-sky-400">
                  <span className="mr-2 text-[0.82rem] font-semibold">
                    Get the Service
                  </span>
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.167 10h11.666m-4.583-4.583L15.833 10l-4.583 4.583"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
