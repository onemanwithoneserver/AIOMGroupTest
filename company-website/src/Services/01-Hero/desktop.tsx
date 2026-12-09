import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import ServicesHeroStage from "../components/ServicesHeroStage";
import { servicesHeroData, type ServicesHeroProps } from "./data";

export default function ServicesHeroDesktop({ onNavigate }: ServicesHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".svc-hero-stagger", {
        autoAlpha: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  function scrollToFirstDiscipline() {
    document
      .getElementById("service-software")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      ref={heroRef}
      id="services-hero"
      className="hero-surface relative overflow-hidden pt-26 pb-14"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_540px] items-center gap-x-10 gap-y-6">
          <div className="flex flex-col items-start">
            <span className="svc-hero-stagger inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] shadow-2xs dark:border-slate-700 dark:bg-slate-900/90 dark:text-teal-400">
              <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
              <span>{servicesHeroData.eyebrow}</span>
            </span>

            <h1 className="svc-hero-stagger mt-5 font-display text-[3.75rem] leading-[1.03] font-bold tracking-[-0.025em] text-[var(--text)]">
              <span className="block text-[var(--text-secondary)]">
                {servicesHeroData.headlineTop}
              </span>
              <span className="gradient-text block">
                {servicesHeroData.headlineAccent}
              </span>
              <span className="block">{servicesHeroData.headlineEnd}</span>
            </h1>

            <p className="svc-hero-stagger mt-4 max-w-[540px] text-[16.5px] leading-[1.65] text-[var(--text-muted)]">
              {servicesHeroData.subtitle}
            </p>

            <div className="svc-hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[15px] font-semibold text-white transition-shadow"
              >
                <span className="relative z-10">
                  {servicesHeroData.primaryCta}
                </span>
                <span
                  className="relative z-10 inline-flex h-[18px] w-[18px] items-center justify-center"
                  aria-hidden="true"
                >
                  <ChevronRightIcon
                    sx={{ fontSize: 19 }}
                    className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0"
                  />
                  <ArrowForwardIcon
                    sx={{ fontSize: 17 }}
                    className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
              </motion.a>

              <motion.a
                href="#service-software"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToFirstDiscipline();
                }}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="liquid-glass-pill group relative inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-[var(--text)] transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-300"
              >
                <span className="relative z-10">
                  {servicesHeroData.secondaryCta}
                </span>
                <TrendingUpIcon
                  sx={{ fontSize: 18 }}
                  className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>

            <div className="svc-hero-stagger mt-8">
              <motion.div
                whileHover={reducedMotion ? undefined : { y: -2 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="liquid-glass-card relative inline-flex overflow-hidden rounded-[8px]"
              >
                {servicesHeroData.metrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={`relative z-10 px-6 py-3.5 ${
                      idx > 0
                        ? "border-l border-white/65 dark:border-white/12"
                        : ""
                    }`}
                  >
                    <div className="font-display text-[26px] font-bold leading-none text-[#1D4ED8] dark:text-sky-400">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[12px] font-medium whitespace-nowrap text-[#4B5563] dark:text-slate-300">
                      {m.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="svc-hero-stagger flex justify-center">
            <ServicesHeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
