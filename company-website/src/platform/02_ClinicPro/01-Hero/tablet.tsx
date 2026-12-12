import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { clinicProHeroData, type ClinicProSectionProps } from "./data";
import ClinicProHeroVisual from "./ClinicProHeroVisual";

export default function ClinicProHeroTablet({
  onNavigate,
}: ClinicProSectionProps) {
  const reducedMotion = useReducedMotion();

  function scrollToPlatform() {
    document
      .getElementById("clinicpro-types")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      id="clinicpro-hero"
      className="hero-surface relative overflow-hidden pt-28 pb-14"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">ClinicPro</span>
        </nav>

        <div className="text-[12.5px] font-semibold text-[#0F766E] dark:text-teal-300">
          {clinicProHeroData.eyebrow}
        </div>

        <h1 className="mt-2.5 font-display text-[40px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{clinicProHeroData.headlineTop}</span>
          <span className="block">{clinicProHeroData.headlineAccent}</span>
        </h1>

        <p className="mt-3.5 max-w-[660px] text-[15.5px] leading-[1.68] text-[#334155] dark:text-slate-200">
          {clinicProHeroData.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F766E] px-6 font-display text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0B5D56]"
          >
            {clinicProHeroData.primaryCta}
          </a>
          <a
            href="#clinicpro-types"
            onClick={(e) => {
              e.preventDefault();
              scrollToPlatform();
            }}
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          >
            <span>{clinicProHeroData.secondaryCta}</span>
            <HoverArrow size={14} />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#CBD5E1]/75 pt-4 dark:border-slate-700/75">
          {clinicProHeroData.standards.map((item) => (
            <div key={item.title}>
              <div className="text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                {item.title}
              </div>
              <div className="mt-0.5 text-[11.5px] text-[#475569] dark:text-slate-300">
                {item.detail}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <PlatformHeroStage
            variant="clinicpro"
            consoleLabel="Live Clinic Board"
            meshLabel="3D Clinic Lattice"
            height3DClass="h-[360px]"
            enableTilt={false}
          >
            <ClinicProHeroVisual />
          </PlatformHeroStage>
        </div>
      </div>
    </section>
  );
}
