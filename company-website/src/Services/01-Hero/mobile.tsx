import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ServicesHeroStage from "../components/ServicesHeroStage";
import { servicesHeroData, type ServicesHeroProps } from "./data";

export default function ServicesHeroMobile({ onNavigate }: ServicesHeroProps) {
  function scrollToFirstDiscipline() {
    document
      .getElementById("service-software")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="services-hero"
      className="hero-surface relative overflow-hidden pt-24 pb-10"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="flex flex-col items-start gap-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:border-slate-700 dark:bg-slate-900/90 dark:text-teal-400">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span>{servicesHeroData.eyebrow}</span>
          </span>

          <h1 className="font-display text-[2.25rem] leading-[1.05] font-bold tracking-[-0.025em] text-[var(--text)]">
            <span className="block text-[var(--text-secondary)]">
              {servicesHeroData.headlineTop}
            </span>
            <span className="gradient-text block">
              {servicesHeroData.headlineAccent}
            </span>
            <span className="block">{servicesHeroData.headlineEnd}</span>
          </h1>

          <p className="text-[15px] leading-[1.6] text-[var(--text-muted)]">
            {servicesHeroData.subtitle}
          </p>

          <div className="flex w-full flex-col gap-2.5">
            <motion.a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              whileTap={{ scale: 0.98 }}
              className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[46px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
            >
              <span className="relative z-10">{servicesHeroData.primaryCta}</span>
              <span className="relative z-10 inline-flex h-[18px] w-[18px] items-center justify-center" aria-hidden="true">
                <ChevronRightIcon sx={{ fontSize: 19 }} className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0" />
                <ArrowForwardIcon sx={{ fontSize: 17 }} className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </span>
            </motion.a>

            <a
              href="#service-software"
              onClick={(e) => {
                e.preventDefault();
                scrollToFirstDiscipline();
              }}
              className="liquid-glass-pill inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold text-[var(--text)]"
            >
              <span>{servicesHeroData.secondaryCta}</span>
              <TrendingUpIcon sx={{ fontSize: 17 }} aria-hidden="true" />
            </a>
          </div>

          <div className="flex w-full justify-center pt-1">
            <ServicesHeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
