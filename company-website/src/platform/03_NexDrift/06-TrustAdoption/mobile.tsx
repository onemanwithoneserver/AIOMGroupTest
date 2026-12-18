import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { trustAdoptionData } from "./data";

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C", "#1D4ED8", "#0F766E"];

export default function TrustAdoptionMobile() {
  return (
    <section
      id="nexdrift-trust"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<VerifiedUserOutlinedIcon sx={{ fontSize: 14, color: "#C2410C" }} aria-hidden="true" />}
          label={trustAdoptionData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {trustAdoptionData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {trustAdoptionData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {trustAdoptionData.trustPillars.slice(0, 6).map((p, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <div
                key={p.title}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <NexDriftIcon name={p.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {p.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
