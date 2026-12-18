import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { howItWorksData } from "./data";

const STEP_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C"];

export default function HowItWorksMobile() {
  return (
    <section
      id="nexdrift-how"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={
            <TimelineOutlinedIcon
              sx={{ fontSize: 14, color: "#1D4ED8" }}
              aria-hidden="true"
            />
          }
          label={howItWorksData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {howItWorksData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {howItWorksData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/nexdrift/datacenter-ops.jpg")}
          alt="NexDrift sovereign infrastructure"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {howItWorksData.steps.map((step, idx) => {
            const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
            return (
              <div
                key={step.num}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <NexDriftIcon name={step.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {step.num} · {step.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {step.shortDesc}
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
