import { useRef } from "react";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { usePlatformHeroEntrance } from "../../_shared/usePlatformHeroEntrance";
import { clinicProHeroData, type ClinicProSectionProps } from "./data";
import ClinicProHeroVisual from "./ClinicProHeroVisual";

export default function ClinicProHeroDesktop({
  onNavigate,
}: ClinicProSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  usePlatformHeroEntrance(heroRef, ".clinicpro-hero-stagger");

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
            <div className="clinicpro-hero-stagger text-[13px] font-semibold text-[#0F766E] dark:text-teal-300">
              {clinicProHeroData.eyebrow}
            </div>

            <h1 className="clinicpro-hero-stagger mt-3 font-display text-[clamp(42px,4.4vw,58px)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{clinicProHeroData.headlineTop}</span>
              <span className="block">{clinicProHeroData.headlineAccent}</span>
            </h1>

            <p className="clinicpro-hero-stagger mt-4 max-w-[540px] text-[17.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
              {clinicProHeroData.subtitle}
            </p>

            <div className="clinicpro-hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#0F766E] px-6 font-display text-[14.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0B5D56]"
              >
                {clinicProHeroData.primaryCta}
              </a>
              <a
                href="#clinicpro-types"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToPlatform();
                }}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-[14.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                <span>{clinicProHeroData.secondaryCta}</span>
                <HoverArrow size={15} />
              </a>
            </div>

            <div className="clinicpro-hero-stagger mt-9 grid max-w-[580px] grid-cols-3 gap-5 border-t border-[#CBD5E1]/75 pt-5 dark:border-slate-700/75">
              {clinicProHeroData.standards.map((item) => (
                <div key={item.title}>
                  <div className="text-[13px] leading-snug font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                    {item.detail}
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
