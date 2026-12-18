import FingerprintOutlinedIcon from "@mui/icons-material/FingerprintOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { goldenStateData } from "./data";

export default function GoldenStateInsightsMobile() {
  return (
    <section
      id="nexdrift-goldenstate"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<FingerprintOutlinedIcon sx={{ fontSize: 14, color: "#6D28D9" }} aria-hidden="true" />}
          label={goldenStateData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {goldenStateData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {goldenStateData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/nexdrift/soc-command.jpg")}
          alt="NexDrift command center"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {goldenStateData.diffFeatures.map((feat, idx) => {
            const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
            return (
              <div
                key={feat.title}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <NexDriftIcon name={feat.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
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
    </section>
  );
}
