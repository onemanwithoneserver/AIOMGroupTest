import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import SceneLoader from "../../components/three/SceneLoader";
import { AnimatedMetric, heroData } from "./data";

export default function HeroTablet() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".hero-stagger", {
        autoAlpha: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top bottom",
          end: "bottom top",
          toggleActions: "play reset play reset",
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-surface relative overflow-hidden pt-28 pb-12"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[760px] px-8">
        <div className="flex flex-col items-start gap-7">
          <h1 className="hero-stagger text-5xl leading-[1.04] font-bold tracking-[-0.025em] text-[var(--text)]">
            <span className="block text-[var(--text-secondary)]">{heroData.headlineTop}</span>
            <span className="gradient-text block">{heroData.headlineAccent}</span>
            <span className="block">{heroData.headlineEnd}</span>
          </h1>

          <p className="hero-stagger max-w-[540px] text-[17px] leading-[1.6] text-[var(--text-muted)]">
            {heroData.description}
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-3">
            <motion.a
              href="#products"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[15px] font-semibold text-white"
            >
              <span className="relative z-10">Explore Platforms</span>
              <span className="relative z-10 inline-flex h-[18px] w-[18px] items-center justify-center" aria-hidden="true">
                <ChevronRightIcon sx={{ fontSize: 19 }} className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0" />
                <ArrowForwardIcon sx={{ fontSize: 17 }} className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              className="liquid-glass-pill group relative inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-[var(--text)]"
            >
              <span className="relative z-10">Schedule Consultation</span>
              <TrendingUpIcon sx={{ fontSize: 18 }} className="relative z-10" aria-hidden="true" />
            </motion.a>
          </div>

          <div className="hero-stagger flex w-full justify-center">
            <SceneLoader />
          </div>

          <div className="hero-stagger">
            <div className="liquid-glass-card relative inline-flex overflow-hidden rounded-[22px]">
              {heroData.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`relative z-10 px-6 py-3.5 ${idx > 0 ? "border-l border-white/65 dark:border-white/12" : ""}`}
                >
                  <div className="font-display text-[28px] leading-none font-bold text-[#1D4ED8] dark:text-sky-400">
                    <AnimatedMetric value={m.value} />
                  </div>
                  <div className="mt-1 text-[12.5px] font-medium whitespace-nowrap text-[#4B5563] dark:text-slate-300">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
