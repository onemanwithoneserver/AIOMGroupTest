import { useState } from "react";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { estateModulesData } from "./data";

type EstateTab = "domains" | "workspaces";

const ESTATE_TABS: readonly { id: EstateTab; label: string }[] = [
  { id: "domains", label: "Estate Coverage" },
  { id: "workspaces", label: "Workspaces" },
];

const CARD_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C", "#1D4ED8", "#0F766E"];

export default function EstateModulesTablet() {
  const [activeTab, setActiveTab] = useState<EstateTab>("domains");

  return (
    <section
      id="nexdrift-estate"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<DnsOutlinedIcon sx={{ fontSize: 15, color: "#0F766E" }} aria-hidden="true" />}
          label={estateModulesData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {estateModulesData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {estateModulesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <PlatformSegmentedTabs
            tabs={ESTATE_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="nexDriftEstateTabTablet"
            ariaLabel="Estate coverage and workspaces"
            compact
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          {activeTab === "domains"
            ? estateModulesData.domains.map((dom, idx) => {
                const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
                return (
                  <div
                    key={dom.title}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                    style={{ borderColor: `${accent}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <PlatformIconTile color={accent} size="sm">
                        <NexDriftIcon name={dom.icon} size={14} />
                      </PlatformIconTile>
                      <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                        {dom.title}
                      </div>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {dom.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })
            : estateModulesData.workspaces.map((ws, idx) => {
                const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
                return (
                  <div
                    key={ws.title}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                    style={{ borderColor: `${accent}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <PlatformIconTile color={accent} size="sm">
                        <NexDriftIcon name={ws.icon} size={14} />
                      </PlatformIconTile>
                      <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                        {ws.title}
                      </div>
                    </div>
                    <p className="mt-2 text-[12px] text-[#475569] dark:text-slate-300">
                      {ws.bullets.join(" · ")}
                    </p>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}
