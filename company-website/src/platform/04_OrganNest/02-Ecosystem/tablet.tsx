import { useState } from "react";
import AgricultureOutlinedIcon from "@mui/icons-material/AgricultureOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { ecosystemData } from "./data";

type RoleTab = "farmers" | "consumers";

const ROLE_TABS: readonly { id: RoleTab; label: string; accent: string }[] = [
  { id: "farmers", label: "For Farmers", accent: "#0F766E" },
  { id: "consumers", label: "For Consumers", accent: "#1D4ED8" },
];

export default function EcosystemTablet() {
  const [role, setRole] = useState<RoleTab>("farmers");
  const isFarmers = role === "farmers";
  const accent = isFarmers ? "#0F766E" : "#1D4ED8";
  const items = isFarmers ? ecosystemData.farmerCapabilities : ecosystemData.consumerCapabilities;
  const photo = isFarmers ? "/images/organnest/fresh-harvest.jpg" : "/images/organnest/farm-produce.jpg";

  return (
    <section
      id="organnest-ecosystem"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<AgricultureOutlinedIcon sx={{ fontSize: 15, color: "#0F766E" }} aria-hidden="true" />}
          label={ecosystemData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {ecosystemData.titleStart}
          <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
            {ecosystemData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <PlatformSegmentedTabs
            tabs={ROLE_TABS}
            activeId={role}
            onChange={setRole}
            layoutId="organNestRoleTabTablet"
            ariaLabel="OrganNest audience views"
            compact
          />
        </div>

        <img
          src={assetUrl(photo)}
          alt={isFarmers ? ecosystemData.farmersTitle : ecosystemData.consumersTitle}
          loading="lazy"
          className="mt-5 aspect-[16/7] w-full rounded-[14px] border object-cover"
          style={{ borderColor: `${accent}38` }}
        />

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
              style={{ borderColor: `${accent}38` }}
            >
              <PlatformIconTile color={accent} size="sm">
                <OrganNestIcon name={item.icon} size={14} />
              </PlatformIconTile>
              <div>
                <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </div>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
