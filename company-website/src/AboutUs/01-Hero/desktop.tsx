import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import { assetUrl } from "../../components/data/siteData";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { aboutHeroData, type AboutHeroProps } from "./data";

export default function AboutHeroDesktop({ onNavigate }: AboutHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".about-hero-stagger", {
        autoAlpha: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.07,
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
      id="about-hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className="about-hero-stagger mb-6 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">About Us</span>
        </nav>

        <div className="grid grid-cols-[1.08fr_0.92fr] items-center gap-12 xl:gap-16">
          <div>
            <div className="about-hero-stagger inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
              <BusinessOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              <span>{aboutHeroData.badge}</span>
            </div>

            <h1 className="about-hero-stagger mt-5 font-display text-[clamp(42px,4.4vw,58px)] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{aboutHeroData.headlineLead}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {aboutHeroData.headlineAccent}
              </span>
            </h1>

            <p className="about-hero-stagger mt-5 max-w-[600px] text-[16px] leading-[1.7] text-[#334155] dark:text-slate-200">
              {aboutHeroData.introPrimary}
            </p>
            <p className="about-hero-stagger mt-2.5 max-w-[600px] text-[14.5px] leading-[1.68] text-[#475569] dark:text-slate-300">
              {aboutHeroData.introSecondary}
            </p>

            <div className="about-hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="/contact"
                whileHover={reducedMotion ? undefined : { scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="liquid-glass-cta group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
              >
                <span>{aboutHeroData.primaryCta}</span>
                <ArrowForwardIcon
                  sx={{ fontSize: 17 }}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <a
                href="/leadership"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("leadership");
                }}
                className="inline-flex min-h-[46px] items-center rounded-full bg-white/85 px-5 text-[14.5px] font-semibold text-[#0F172A] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.18)] transition-all hover:-translate-y-0.5 hover:text-[#1D4ED8] dark:bg-slate-800/85 dark:text-slate-100 dark:hover:text-sky-300"
              >
                {aboutHeroData.secondaryCta}
              </a>
            </div>

            <div className="about-hero-stagger mt-9 grid max-w-[540px] grid-cols-3 gap-6">
              {aboutHeroData.hubs.map((hub) => (
                <div key={hub.city}>
                  <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                    {hub.city}
                  </div>
                  <div className="mt-0.5 text-[12.5px] font-medium text-[#475569] dark:text-slate-400">
                    {hub.role}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-hero-stagger flex justify-center">
            <img
              src={assetUrl(aboutHeroData.image)}
              alt={aboutHeroData.imageAlt}
              className="h-[420px] w-full rounded-tl-[64px] rounded-tr-[18px] rounded-br-[64px] rounded-bl-[18px] object-cover object-center shadow-[0_32px_64px_-20px_rgba(15,23,42,0.28)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
