import { HoverArrow } from "../../../components/ui/HoverArrow";
import { OrganNestIcon } from "../shared";
import { communityMissionData, type CommunityMissionProps } from "./data";

export default function CommunityMissionTablet({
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
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-14 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {communityMissionData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {communityMissionData.titleStart}
          <span className="text-[#1D4ED8]">{communityMissionData.titleAccent}</span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {communityMissionData.cards.map((card) => (
            <div
              key={card.audience}
              className="flex flex-col justify-between rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
            >
              <div>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: card.accent }}
                >
                  <OrganNestIcon name={card.icon} size={20} />
                </span>
                <div className="mt-3 font-display text-[18px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {card.headline}
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569] dark:text-[var(--text-muted)]">
                  {card.desc}
                </p>
              </div>
              <a
                href="/contact"
                onClick={handleContactClick}
                className="group mt-5 inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full px-4 font-display text-[13px] font-bold text-white"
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
