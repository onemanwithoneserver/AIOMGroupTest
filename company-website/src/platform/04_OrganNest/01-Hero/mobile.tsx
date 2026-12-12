import { HoverArrow } from "../../../components/ui/HoverArrow";
import { OrganNestIcon } from "../shared";
import { organNestHeroData, type OrganNestSectionProps } from "./data";
import OrganNestHeroVisual from "./OrganNestHeroVisual";

export default function OrganNestHeroMobile({
  onNavigate,
}: OrganNestSectionProps) {
  function scrollToMarketplace() {
    document
      .getElementById("organnest-ecosystem")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="organnest-hero"
      className="hero-surface relative overflow-hidden pt-24 pb-12"
    >
      <div className="mx-auto w-full px-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 py-1 pr-3 pl-1.5 text-[10.5px] font-bold tracking-[0.08em] text-[#0F172A] uppercase dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0F766E] text-white">
            <OrganNestIcon name="eco" size={12} />
          </span>
          <span>{organNestHeroData.eyebrow}</span>
        </div>

        <h1 className="mt-4 font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{organNestHeroData.headlineTop}</span>
          <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {organNestHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3 text-[15px] leading-[1.6] text-[#334155] dark:text-slate-200">
          {organNestHeroData.subtitle}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={scrollToMarketplace}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 font-display text-[13.5px] font-bold text-white shadow-md"
          >
            <span>{organNestHeroData.primaryCta}</span>
            <HoverArrow size={14} />
          </button>
          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 font-display text-[13.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <span>{organNestHeroData.secondaryCta}</span>
            <HoverArrow size={14} />
          </a>
        </div>

        <div className="mt-7">
          <OrganNestHeroVisual />
        </div>
      </div>
    </section>
  );
}
