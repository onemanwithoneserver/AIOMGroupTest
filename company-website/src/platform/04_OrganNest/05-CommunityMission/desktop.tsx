import { HoverArrow } from "../../../components/ui/HoverArrow";
import { PlatformReveal, PlatformSpotlightCard } from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { communityMissionData, type CommunityMissionProps } from "./data";

export default function CommunityMissionDesktop({
  onNavigate,
}: CommunityMissionProps) {
  function handleContactClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  return (
    <section
      id="organnest-community"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-16 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        <PlatformReveal className="max-w-[700px]">
          <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {communityMissionData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
            {communityMissionData.titleStart}
            <span className="text-[#1D4ED8]">{communityMissionData.titleAccent}</span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
            {communityMissionData.subtitle}
          </p>
        </PlatformReveal>

        {/* Two Community Action Cards */}
        <div className="mt-8 grid grid-cols-2 gap-6">
          {communityMissionData.cards.map((card) => (
            <PlatformSpotlightCard
              key={card.audience}
              className="liquid-glass flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-xs"
                    style={{ backgroundColor: card.accent }}
                  >
                    <OrganNestIcon name={card.icon} size={22} />
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white uppercase"
                    style={{ backgroundColor: card.accent }}
                  >
                    {card.audience}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[22px] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
                  {card.headline}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
                  {card.desc}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="/contact"
                  onClick={handleContactClick}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 font-display text-[14px] font-bold text-white shadow-xs transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: card.accent }}
                >
                  <span>{card.cta}</span>
                  <HoverArrow size={15} />
                </a>
              </div>
            </PlatformSpotlightCard>
          ))}
        </div>

        {/* AIOM Group Initiative Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] px-6 py-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2545] text-white">
              <OrganNestIcon name="globe" size={20} />
            </span>
            <div>
              <div className="font-display text-[15px] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
                {communityMissionData.initiativeTitle}
              </div>
              <div className="text-[13px] text-[#475569] dark:text-[var(--text-muted)]">
                {communityMissionData.initiativeDesc}
              </div>
            </div>
          </div>
          <span className="rounded-full border border-[#0F766E]/25 bg-white px-3.5 py-1 text-[12px] font-semibold text-[#0F766E] dark:bg-[var(--bg)]">
            Strengthening Agriculture
          </span>
        </div>
      </div>
    </section>
  );
}
