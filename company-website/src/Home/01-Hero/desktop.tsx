import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import SceneLoader from "../../components/three/SceneLoader";
import { useAppStore } from "../../components/store/useAppStore";
import { AnimatedMetric, heroData, robotSquad } from "./data";

export default function HeroDesktop() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const activeRobotIndex = useAppStore((s) => s.activeRobotIndex);
  const currentRobot =
    robotSquad[activeRobotIndex % robotSquad.length] ?? robotSquad[0];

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
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-surface relative overflow-hidden pt-24 pb-14"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.14)_0%,transparent_70%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[22%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.12)_0%,transparent_70%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(20,184,166,0.18)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      {!reducedMotion && (
        <motion.div
          animate={{ x: [0, 26, -14, 0], y: [0, -18, 12, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: `radial-gradient(circle, ${currentRobot.accent}22 0%, transparent 70%)` }}
          className="pointer-events-none absolute top-12 right-[8%] h-[440px] w-[440px] rounded-full blur-3xl transition-colors duration-700"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_540px] items-center gap-x-10 gap-y-6">
          <div className="col-start-1 row-start-1 flex flex-col items-start self-end">
            <h1 className="hero-stagger text-[4rem] leading-[1.03] font-bold tracking-[-0.025em] text-[var(--text)]">
              <span className="block text-[var(--text-secondary)]">{heroData.headlineTop}</span>
              <span className="gradient-text block">{heroData.headlineAccent}</span>
              <span className="block">{heroData.headlineEnd}</span>
            </h1>

            <p className="hero-stagger mt-4 max-w-[520px] text-[17px] leading-[1.6] text-[var(--text-muted)]">
              {heroData.description}
            </p>

            <div className="hero-stagger mt-6 flex items-center gap-3">
              <motion.a
                href="#products"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[15px] font-semibold text-white transition-shadow"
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
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="liquid-glass-pill group relative inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-[var(--text)] transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-300"
              >
                <span className="relative z-10">Schedule Consultation</span>
                <TrendingUpIcon sx={{ fontSize: 18 }} className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          <div className="hero-stagger col-start-2 row-span-2 row-start-1 flex justify-center self-center">
            <SceneLoader />
          </div>

          <div className="hero-stagger col-start-1 row-start-2 self-start">
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="liquid-glass-card relative inline-flex overflow-hidden rounded-[22px]"
            >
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
