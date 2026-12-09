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

export default function ServicesHeroTablet({ onNavigate }: ServicesHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".svc-hero-stagger", {
        autoAlpha: 0,
        y: 18,
        duration: 0.6,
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
      className="hero-surface relative overflow-hidden pt-26 pb-12"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-[780px] px-7">
        <div className="flex flex-col items-start gap-6">
          <span className="svc-hero-stagger inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:border-slate-700 dark:bg-slate-900/90 dark:text-teal-400">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span>{servicesHeroData.eyebrow}</span>
          </span>

          <h1 className="svc-hero-stagger font-display text-5xl leading-[1.04] font-bold tracking-[-0.025em] text-[var(--text)]">
            <span className="block text-[var(--text-secondary)]">
              {servicesHeroData.headlineTop}
            </span>
            <span className="gradient-text block">
              {servicesHeroData.headlineAccent}
            </span>
            <span className="block">{servicesHeroData.headlineEnd}</span>
          </h1>

          <p className="svc-hero-stagger max-w-[560px] text-[16px] leading-[1.65] text-[var(--text-muted)]">
            {servicesHeroData.subtitle}
          </p>

          <div className="svc-hero-stagger flex flex-wrap items-center gap-3">
            <motion.a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              whileHover={{ y: -2 }}
              className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[46px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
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
              className="liquid-glass-pill inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold text-[var(--text)]"
            >
              <span>{servicesHeroData.secondaryCta}</span>
              <TrendingUpIcon sx={{ fontSize: 18 }} aria-hidden="true" />
            </a>
          </div>

          <div className="svc-hero-stagger flex w-full justify-center pt-2">
            <ServicesHeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
