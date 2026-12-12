import { HoverArrow } from "../../../components/ui/HoverArrow";
import { BioGateIcon } from "../shared";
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
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 py-1 pr-3.5 pl-1.5 text-[11.5px] font-bold tracking-[0.1em] text-[#0F172A] uppercase dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1D4ED8] text-white">
            <BioGateIcon name="shield" size={13} />
          </span>
          <span>{bioGateHeroData.eyebrow}</span>
        </div>

        <h1 className="mt-4 font-display text-[42px] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{bioGateHeroData.headlineTop}</span>
          <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {bioGateHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 max-w-[640px] text-[16.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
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
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1D4ED8] px-5 font-display text-[14px] font-bold text-white shadow-md"
          >
            <span>{bioGateHeroData.primaryCta}</span>
            <HoverArrow size={14} />
          </a>
          <button
            type="button"
            onClick={scrollToCapabilities}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 font-display text-[14px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <span>{bioGateHeroData.secondaryCta}</span>
            <HoverArrow size={14} />
          </button>
        </div>

        <div className="mt-8">
          <BioGateHeroVisual />
        </div>
      </div>
    </section>
  );
}
