import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { motion, useInView } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { ensureGsapRegistered, gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import SceneLoader from "../three/SceneLoader";
import { heroData, robotSquad } from "../../data/siteData";
import { useAppStore } from "../../store/useAppStore";

function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRunRef = useRef(false);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const hasNumber = Boolean(match);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!inView || reducedMotion || !hasNumber || hasRunRef.current) return;
    hasRunRef.current = true;
    let raf = 0;
    const duration = 900;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.max(1, Math.round(eased * target)));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, hasNumber, target]);

  return <span ref={ref}>{hasNumber ? `${count}${suffix}` : value}</span>;
}

export default function Hero() {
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
      className="hero-surface relative overflow-hidden pt-24 pb-10 sm:pt-28 lg:pt-24 lg:pb-14"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Liquid Chromatic Refraction Orbs (provide rich soft light for Liquid Glass blur/saturation) */}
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
          animate={{
            x: [0, 26, -14, 0],
            y: [0, -18, 12, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: `radial-gradient(circle, ${currentRobot.accent}22 0%, transparent 70%)`,
          }}
          className="pointer-events-none absolute top-12 right-[8%] h-[440px] w-[440px] rounded-full blur-3xl transition-colors duration-700"
          aria-hidden="true"
        />
      )}

      {/* Wrapped Compact Hero Grid:
          - Desktop: tightly balanced left editorial + 540px right stage (~72% from left, ~52% from top)
          - Mobile: robot stage moves cleanly below headline & buttons, centered at 320px wide */}
      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <div className="grid items-center gap-y-7 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-x-10 lg:gap-y-6">
          {/* Editorial Left Column (Headline + Description + CTAs) */}
          <div className="order-1 flex flex-col items-start lg:col-start-1 lg:row-start-1 lg:self-end">
            <h1 className="hero-stagger text-[2.5rem] leading-[1.03] font-bold tracking-[-0.025em] text-[var(--text)] sm:text-5xl lg:text-[4rem]">
              <span className="block text-[var(--text-secondary)]">
                {heroData.headlineTop}
              </span>
              <span className="gradient-text block">
                {heroData.headlineAccent}
              </span>
              <span className="block">{heroData.headlineEnd}</span>
            </h1>

            <p className="hero-stagger mt-4 max-w-[520px] text-[15.5px] leading-[1.6] text-[var(--text-muted)] sm:text-[17px]">
              {heroData.description}
            </p>

            <div className="hero-stagger mt-6 flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <motion.a
                href="#products"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[15px] font-semibold text-white transition-shadow max-sm:w-full"
              >
                <span className="relative z-10">Explore Platforms</span>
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
                href="#contact"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="liquid-glass-pill group relative inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold text-[var(--text)] transition-colors hover:text-[#1D4ED8] max-sm:w-full dark:hover:text-sky-300"
              >
                <span className="relative z-10">Schedule Consultation</span>
                <TrendingUpIcon
                  sx={{ fontSize: 18 }}
                  className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </div>

          {/* Robot Stage (Mobile: below headline & buttons centered 320px; Desktop: right half) */}
          <div className="hero-stagger order-2 flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <SceneLoader />
          </div>

          {/* Liquid Glass Unified Metrics Capsule */}
          <div className="hero-stagger order-3 lg:col-start-1 lg:row-start-2 lg:self-start">
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="liquid-glass-card relative inline-flex w-full flex-wrap overflow-hidden rounded-[22px] sm:w-auto"
            >
              {heroData.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`relative z-10 flex-1 px-4 py-3.5 sm:flex-none sm:px-6 ${
                    idx > 0
                      ? "border-l border-white/65 dark:border-white/12"
                      : ""
                  }`}
                >
                  <div className="font-display text-[26px] leading-none font-bold text-[#1D4ED8] sm:text-[28px] dark:text-sky-400">
                    <AnimatedMetric value={m.value} />
                  </div>
                  <div className="mt-1 text-[12px] font-medium whitespace-nowrap text-[#4B5563] sm:text-[12.5px] dark:text-slate-300">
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
