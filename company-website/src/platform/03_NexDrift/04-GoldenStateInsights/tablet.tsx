import FingerprintOutlinedIcon from "@mui/icons-material/FingerprintOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { goldenStateData } from "./data";

export default function GoldenStateInsightsTablet() {
  return (
    <section
      id="nexdrift-goldenstate"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<FingerprintOutlinedIcon sx={{ fontSize: 15, color: "#6D28D9" }} aria-hidden="true" />}
          label={goldenStateData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {goldenStateData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {goldenStateData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-12 gap-5">
          <div className="col-span-6 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-lg">
            <img
              src={assetUrl("/images/nexdrift/soc-command.jpg")}
              alt="NexDrift command center"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="space-y-2 p-4 font-mono text-[11px]">
              {goldenStateData.diffLines.map((line) => (
                <div
                  key={line.key}
                  className="flex items-center justify-between rounded-[8px] bg-white/[0.07] px-3 py-2"
                >
                  <span className="font-bold">{line.key}</span>
                  <span className={line.status === "unauthorized" ? "text-rose-300" : "text-emerald-300"}>
                    {line.actual}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6 space-y-3">
            {goldenStateData.diffFeatures.map((feat, idx) => {
              const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
              return (
                <div
                  key={feat.title}
                  className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                  style={{ borderColor: `${accent}38` }}
                >
                  <PlatformIconTile color={accent} size="sm">
                    <NexDriftIcon name={feat.icon} size={14} />
                  </PlatformIconTile>
                  <div>
                    <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                      {feat.title}
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
