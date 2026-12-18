import { motion } from "motion/react";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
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

export default function CommunityMissionDesktop({ onNavigate }: CommunityMissionProps) {
  const reducedMotion = useReducedMotion();

  function handleCta(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  return (
    <section
      id="organnest-community"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="max-w-[680px]">
          <PlatformEyebrowPill
            icon={
              <GroupsOutlinedIcon
                sx={{ fontSize: 15, color: "#6D28D9" }}
                aria-hidden="true"
              />
            }
            label={communityMissionData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {communityMissionData.titleStart}
            <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
              {communityMissionData.titleAccent}
            </span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6">
          {communityMissionData.cards.map((card, idx) => (
            <motion.article
              key={card.audience}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_20px_42px_-12px_rgba(15,23,42,0.2)]"
              style={{ borderColor: `${card.accent}38` }}
            >
              <div className="relative aspect-[16/8] w-full overflow-hidden">
                <img
                  src={assetUrl(CARD_PHOTOS[idx])}
                  alt={card.audience}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/80 via-[#0B2545]/20 to-transparent" />
                <div className="absolute bottom-4 left-5 flex items-center gap-3 text-white">
                  <PlatformIconTile color={card.accent} size="sm">
                    <OrganNestIcon name={card.icon} size={15} />
                  </PlatformIconTile>
                  <span className="font-display text-[13px] font-bold uppercase tracking-wider text-sky-100">
                    {card.audience}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-[21px] font-extrabold text-[#0F172A] dark:text-white">
                  {card.headline}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#475569] dark:text-slate-300">
                  {card.desc}
                </p>
                <a
                  href="/contact"
                  onClick={handleCta}
                  className="group/btn mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 font-display text-[13px] font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                  style={{ backgroundColor: card.accent }}
                >
                  <span>{card.cta}</span>
                  <HoverArrow size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] px-6 py-4 dark:border-slate-700/80">
          <div className="font-display text-[14.5px] font-extrabold text-[#0F172A] dark:text-white">
            {communityMissionData.initiativeTitle}
          </div>
          <div className="text-[13px] text-[#475569] dark:text-slate-300">
            {communityMissionData.initiativeDesc}
          </div>
        </div>
      </div>
    </section>
  );
}
