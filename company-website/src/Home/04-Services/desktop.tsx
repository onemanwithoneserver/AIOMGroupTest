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

export default function ServicesDesktop() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F7FAFE] py-20 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-[#818CF8]/15 blur-3xl"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <SettingsOutlinedIcon
              sx={{ fontSize: 16, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{servicesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(36px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {servicesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {servicesHeader.headlineAccent}
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-4 gap-5">
          {exactServiceCards.map((service, idx) => (
            <ScrollReveal key={service.id} delay={(idx % 4) * 0.07}>
              <motion.a
                href={service.href}
                onClick={(e) => handleServiceInquiry(e, service.title)}
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="group liquid-glass relative flex h-full flex-col items-start overflow-hidden rounded-[8px] border border-[#e2e8f0] p-6 pb-[70px] dark:border-white/15"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: service.topGradient }}
                />

                <div className="mb-4 flex items-center gap-4">
                  <div className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[4deg]">
                    <Icon3D name={service.icon} size={42} />
                  </div>
                  <h4 className="font-display text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-[#0F172A] dark:text-white">
                    {service.title}
                  </h4>
                </div>

                <p className="text-[14px] leading-[1.6] text-[#334155] dark:text-slate-200">
                  {service.desc}
                </p>

                <ul className="mt-4 mb-6 flex flex-col gap-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-[0.875rem] font-medium text-[#1E293B] dark:text-slate-200"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-[#2563EB] transition-transform duration-250 group-hover:scale-110 dark:bg-blue-600/20 dark:text-blue-300">
                        <CheckIcon sx={{ fontSize: 13 }} aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="absolute right-5 bottom-5 z-10 flex h-9 items-center justify-center overflow-hidden rounded-full border border-[#E1E9F5] bg-white/90 px-2.5 text-[#334155] shadow-sm transition-all duration-400 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:px-4 group-hover:text-white group-hover:shadow-[0_8px_24px_rgba(6,182,212,0.3)] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                  <span className="mr-0 max-w-0 overflow-hidden whitespace-nowrap text-[0.85rem] font-semibold opacity-0 transition-all duration-400 group-hover:mr-2 group-hover:max-w-[150px] group-hover:opacity-100">
                    Get the Service
                  </span>
                  <svg
                    className="h-[1.1rem] w-[1.1rem] shrink-0 transition-transform duration-400 group-hover:translate-x-1"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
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
