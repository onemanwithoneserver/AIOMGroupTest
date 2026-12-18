import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { communityMissionData, type CommunityMissionProps } from "./data";

const CARD_PHOTOS = [
  "/images/organnest/fresh-harvest.jpg",
  "/images/organnest/farm-produce.jpg",
];

export default function CommunityMissionTablet({ onNavigate }: CommunityMissionProps) {
  function handleCta(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  return (
    <section
      id="organnest-community"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<GroupsOutlinedIcon sx={{ fontSize: 15, color: "#6D28D9" }} aria-hidden="true" />}
          label={communityMissionData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {communityMissionData.titleStart}
          <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
            {communityMissionData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-5">
          {communityMissionData.cards.map((card, idx) => (
            <div
              key={card.audience}
              className="overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-xs"
              style={{ borderColor: `${card.accent}38` }}
            >
              <img
                src={assetUrl(CARD_PHOTOS[idx])}
                alt={card.audience}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center gap-2.5">
                  <PlatformIconTile color={card.accent} size="sm">
                    <OrganNestIcon name={card.icon} size={14} />
                  </PlatformIconTile>
                  <span className="font-display text-[12px] font-bold uppercase tracking-wider" style={{ color: card.accent }}>
                    {card.audience}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                  {card.headline}
                </h3>
                <p className="mt-1.5 text-[12.5px] text-[#475569] dark:text-slate-300">
                  {card.desc}
                </p>
                <a
                  href="/contact"
                  onClick={handleCta}
                  className="mt-4 inline-flex min-h-[38px] items-center rounded-full px-4 font-display text-[12.5px] font-bold text-white"
                  style={{ backgroundColor: card.accent }}
                >
                  {card.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
