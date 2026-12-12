import { useRef } from "react";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { usePlatformHeroEntrance } from "../../_shared/usePlatformHeroEntrance";
import { bioGateHeroData, type BioGateSectionProps } from "./data";
import BioGateHeroVisual from "./BioGateHeroVisual";

export default function BioGateHeroDesktop({
  onNavigate,
}: BioGateSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  usePlatformHeroEntrance(heroRef, ".biogate-hero-stagger");

  function scrollToCapabilities() {
    document
      .getElementById("biogate-capabilities")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      ref={heroRef}
      id="biogate-hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className="biogate-hero-stagger mb-4 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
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
            href="/#products"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home", "#products");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Platforms
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">BIOGATE 2035</span>
        </nav>

        <div className="grid grid-cols-[1.02fr_0.98fr] items-center gap-10 xl:gap-14">
          <div className="self-start pt-2">
            <div className="biogate-hero-stagger text-[13px] font-semibold text-[#0F766E] dark:text-teal-300">
              {bioGateHeroData.eyebrow}
            </div>

            <h1 className="biogate-hero-stagger mt-3 font-display text-[clamp(40px,4.3vw,56px)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{bioGateHeroData.headlineTop}</span>
              <span className="block">{bioGateHeroData.headlineAccent}</span>
            </h1>

            <p className="biogate-hero-stagger mt-4 max-w-[540px] text-[17.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
              {bioGateHeroData.subtitle}
            </p>

            <div className="biogate-hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#1D4ED8] px-6 font-display text-[14.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
              >
                {bioGateHeroData.primaryCta}
              </a>

              <button
                type="button"
                onClick={scrollToCapabilities}
                className="group inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-[14.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                <span>{bioGateHeroData.secondaryCta}</span>
                <HoverArrow size={15} />
              </button>
            </div>

            <div className="biogate-hero-stagger mt-9 grid max-w-[580px] grid-cols-3 gap-5 border-t border-[#CBD5E1]/75 pt-5 dark:border-slate-700/75">
              {bioGateHeroData.standards.map((item) => (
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

          <div className="biogate-hero-stagger py-3">
            <PlatformHeroStage
              variant="biogate"
              consoleLabel="AI Command Console"
              meshLabel="3D Sensor Portal"
              height3DClass="h-[395px]"
            >
              <BioGateHeroVisual />
            </PlatformHeroStage>
          </div>
        </div>
      </div>
    </section>
  );
}
