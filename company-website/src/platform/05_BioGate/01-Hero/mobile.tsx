import { HoverArrow } from "../../../components/ui/HoverArrow";
import { BioGateIcon } from "../shared";
import { bioGateHeroData, type BioGateSectionProps } from "./data";
import BioGateHeroVisual from "./BioGateHeroVisual";

export default function BioGateHeroMobile({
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
      className="hero-surface relative overflow-hidden pt-24 pb-12"
    >
      <div className="mx-auto w-full px-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 py-1 pr-3 pl-1.5 text-[10.5px] font-bold tracking-[0.08em] text-[#0F172A] uppercase dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1D4ED8] text-white">
            <BioGateIcon name="shield" size={12} />
          </span>
          <span>{bioGateHeroData.eyebrow}</span>
        </div>

        <h1 className="mt-4 font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{bioGateHeroData.headlineTop}</span>
          <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {bioGateHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3 text-[15px] leading-[1.6] text-[#334155] dark:text-slate-200">
          {bioGateHeroData.subtitle}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-5 font-display text-[13.5px] font-bold text-white shadow-md"
          >
            <span>{bioGateHeroData.primaryCta}</span>
            <HoverArrow size={14} />
          </a>
          <button
            type="button"
            onClick={scrollToCapabilities}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 font-display text-[13.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <span>{bioGateHeroData.secondaryCta}</span>
            <HoverArrow size={14} />
          </button>
        </div>

        <div className="mt-7">
          <BioGateHeroVisual />
        </div>
      </div>
    </section>
  );
}
