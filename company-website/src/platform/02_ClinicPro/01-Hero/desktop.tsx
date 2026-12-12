import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { ensureGsapRegistered, gsap } from "../../../components/lib/gsap";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { clinicProHeroData, type ClinicProSectionProps } from "./data";
import ClinicProHeroVisual from "./ClinicProHeroVisual";

export default function ClinicProHeroDesktop({
  onNavigate,
}: ClinicProSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".clinicpro-hero-stagger", {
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

  function scrollToPlatform() {
    document
      .getElementById("clinicpro-types")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      ref={heroRef}
      id="clinicpro-hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-12 h-80 w-80 rounded-full bg-[#38BDF8]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 bottom-0 h-80 w-80 rounded-full bg-[#22C55E]/14 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className="clinicpro-hero-stagger mb-4 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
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
          <a
            href="/#pulseneX"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home", "#pulseneX");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Platforms
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">ClinicPro</span>
        </nav>

        <div className="grid grid-cols-[1.04fr_0.96fr] items-center gap-10 xl:gap-14">
          <div className="self-start pt-2">
            <div className="clinicpro-hero-stagger inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 py-1 pr-4 pl-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0F766E] text-white">
                <LocalHospitalOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
              </span>
              <span>{clinicProHeroData.eyebrow}</span>
            </div>

            <h1 className="clinicpro-hero-stagger mt-5 font-display text-[clamp(42px,4.4vw,58px)] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{clinicProHeroData.headlineTop}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0F766E_60%,#16A34A)] bg-clip-text text-transparent">
                {clinicProHeroData.headlineAccent}
              </span>
            </h1>

            <p className="clinicpro-hero-stagger mt-4 max-w-[560px] text-[18px] leading-[1.65] text-[#334155] dark:text-slate-200">
              {clinicProHeroData.subtitle}
            </p>

            <div className="clinicpro-hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                whileHover={reducedMotion ? undefined : { scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="liquid-glass-cta shimmer-btn group relative inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
              >
                <span>{clinicProHeroData.primaryCta}</span>
                <HoverArrow size={17} />
              </motion.a>
              <a
                href="#clinicpro-types"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToPlatform();
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                {clinicProHeroData.secondaryCta}
              </a>
            </div>

            <div className="clinicpro-hero-stagger mt-9 grid max-w-[600px] grid-cols-3 gap-4 border-t border-[#CBD5E1]/75 pt-5 dark:border-slate-700/75">
              {clinicProHeroData.standards.map((item) => (
                <div key={item.title} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#0F766E] text-white">
                    <VerifiedOutlinedIcon sx={{ fontSize: 13 }} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[13px] font-bold leading-snug text-[#0F172A] dark:text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="clinicpro-hero-stagger py-3">
            <PlatformHeroStage
              variant="clinicpro"
              consoleLabel="Live Clinic Board"
              meshLabel="3D Clinic Lattice"
              height3DClass="h-[400px]"
            >
              <ClinicProHeroVisual />
            </PlatformHeroStage>
          </div>
        </div>
      </div>
    </section>
  );
}
