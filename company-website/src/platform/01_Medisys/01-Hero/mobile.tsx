import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { medisysHeroData, type MedisysSectionProps } from "./data";
import MedisysHeroVisual from "./MedisysHeroVisual";

export default function MedisysHeroMobile({ onNavigate }: MedisysSectionProps) {
  const reducedMotion = useReducedMotion();

  function scrollToPlatform() {
    document
      .getElementById("medisys-journey")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      id="medisys-hero"
      className="hero-surface relative overflow-hidden pt-24 pb-10"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full px-5">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[12.5px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">MEDISYS™</span>
        </nav>

        <div className="text-[12px] font-semibold text-[#0F766E] dark:text-teal-300">
          {medisysHeroData.eyebrow}
        </div>

        <h1 className="mt-2 font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          <span className="block">{medisysHeroData.headlineTop}</span>
          <span className="block">{medisysHeroData.headlineAccent}</span>
        </h1>

        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {medisysHeroData.subtitle}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1D4ED8] px-5 font-display text-[14px] font-semibold text-white"
          >
            {medisysHeroData.primaryCta}
          </a>
          <a
            href="#medisys-journey"
            onClick={(e) => {
              e.preventDefault();
              scrollToPlatform();
            }}
            className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          >
            <span>{medisysHeroData.secondaryCta}</span>
            <HoverArrow size={14} />
          </a>
        </div>

        <div className="mt-6 space-y-2 border-t border-[#CBD5E1]/75 pt-4 dark:border-slate-700/75">
          {medisysHeroData.standards.map((item) => (
            <div key={item.title} className="text-[12.5px]">
              <span className="font-bold text-[#0F172A] dark:text-white">
                {item.title}
              </span>
              <span className="text-[#475569] dark:text-slate-300">
                {" — "}
                {item.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <PlatformHeroStage
            variant="medisys"
            consoleLabel="Clinical Hub"
            meshLabel="3D Core"
            height3DClass="h-[300px]"
            enableTilt={false}
          >
            <MedisysHeroVisual compact />
          </PlatformHeroStage>
        </div>
      </div>
    </section>
  );
}
