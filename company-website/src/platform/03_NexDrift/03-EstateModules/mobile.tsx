import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { estateModulesData } from "./data";

const CARD_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C", "#1D4ED8", "#0F766E"];

export default function EstateModulesMobile() {
  return (
    <section
      id="nexdrift-estate"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<DnsOutlinedIcon sx={{ fontSize: 14, color: "#0F766E" }} aria-hidden="true" />}
          label={estateModulesData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {estateModulesData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {estateModulesData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {estateModulesData.domains.map((dom, idx) => {
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            return (
              <div
                key={dom.title}
                className="rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <div className="flex items-center gap-2.5">
                  <PlatformIconTile color={accent} size="sm">
                    <NexDriftIcon name={dom.icon} size={14} />
                  </PlatformIconTile>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {dom.title}
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {dom.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10.5px] font-semibold text-[#334155] dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
