import { useState } from "react";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { howItWorksData } from "./data";

const STEP_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C"];

export default function HowItWorksTablet() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = howItWorksData.steps[activeIdx];
  const activeAccent = STEP_ACCENTS[activeIdx % STEP_ACCENTS.length];

  return (
    <section
      id="nexdrift-how"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={
            <TimelineOutlinedIcon
              sx={{ fontSize: 15, color: "#1D4ED8" }}
              aria-hidden="true"
            />
          }
          label={howItWorksData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {howItWorksData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {howItWorksData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-5 gap-2.5">
          {howItWorksData.steps.map((step, idx) => {
            const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
            const isSelected = idx === activeIdx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="cursor-pointer rounded-[14px] border bg-[var(--surface-solid)] p-3.5 text-left shadow-xs"
                style={{ borderColor: isSelected ? accent : `${accent}35` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <NexDriftIcon name={step.icon} size={14} />
                </PlatformIconTile>
                <div className="mt-2 font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                  {step.num} · {step.title}
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="mt-5 grid grid-cols-12 items-center gap-4 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
          style={{ borderColor: `${activeAccent}38` }}
        >
          <img
            src={assetUrl("/images/nexdrift/datacenter-ops.jpg")}
            alt="NexDrift sovereign infrastructure"
            loading="lazy"
            className="col-span-5 aspect-[16/10] w-full rounded-[10px] object-cover"
          />
          <div className="col-span-7">
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: activeAccent }}>
              {activeStep.tag}
            </div>
            <h3 className="mt-1 font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
              {activeStep.num} · {activeStep.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
              {activeStep.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
