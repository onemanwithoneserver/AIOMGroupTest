import { HoverArrow } from "../../../components/ui/HoverArrow";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { bioGateHeroData, type BioGateSectionProps } from "./data";
import BioGateHeroVisual from "./BioGateHeroVisual";

export default function BioGateHeroTablet({
  onNavigate,
}: BioGateSectionProps) {
  function scrollToCapabilities() {
    document
      .getElementById("biogate-capabilities")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="biogate-hero"
      className="hero-surface relative overflow-hidden pt-28 pb-14"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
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
          <span className="text-[#1D4ED8] dark:text-sky-300">BIOGATE 2035</span>
        </nav>

        <div className="text-[12.5px] font-semibold text-[#0F766E] dark:text-teal-300">
          {bioGateHeroData.eyebrow}
        </div>

        <h1 className="mt-2.5 font-display text-[40px] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{bioGateHeroData.headlineTop}</span>
          <span className="block">{bioGateHeroData.headlineAccent}</span>
        </h1>

        <p className="mt-3.5 max-w-[660px] text-[16px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {bioGateHeroData.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#1D4ED8] px-6 font-display text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
          >
            {bioGateHeroData.primaryCta}
          </a>
          <button
            type="button"
            onClick={scrollToCapabilities}
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          >
            <span>{bioGateHeroData.secondaryCta}</span>
            <HoverArrow size={14} />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#CBD5E1]/75 pt-4 dark:border-slate-700/75">
          {bioGateHeroData.standards.map((item) => (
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

        <div className="mt-8">
          <PlatformHeroStage
            variant="biogate"
            consoleLabel="AI Command Console"
            meshLabel="3D Sensor Portal"
            height3DClass="h-[350px]"
            enableTilt={false}
          >
            <BioGateHeroVisual />
          </PlatformHeroStage>
        </div>
      </div>
    </section>
  );
}
