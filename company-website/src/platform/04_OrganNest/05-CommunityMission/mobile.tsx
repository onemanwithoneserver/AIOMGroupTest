import { HoverArrow } from "../../../components/ui/HoverArrow";
import { OrganNestIcon } from "../shared";
import { communityMissionData, type CommunityMissionProps } from "./data";

export default function CommunityMissionMobile({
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
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-12 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {communityMissionData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {communityMissionData.titleStart}
          <span className="text-[#1D4ED8]">{communityMissionData.titleAccent}</span>
        </h2>

        <div className="mt-5 space-y-3.5">
          {communityMissionData.cards.map((card) => (
            <div
              key={card.audience}
              className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: card.accent }}
                >
                  <OrganNestIcon name={card.icon} size={18} />
                </span>
                <div className="font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {card.headline}
                </div>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#475569] dark:text-[var(--text-muted)]">
                {card.desc}
              </p>
              <a
                href="/contact"
                onClick={handleContactClick}
                className="group mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 font-display text-[13px] font-bold text-white"
                style={{ backgroundColor: card.accent }}
              >
                <span>{card.cta}</span>
                <HoverArrow size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
