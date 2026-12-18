import { useState } from "react";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { aiDifferentiatorData } from "./data";

export default function AiDifferentiatorMobile() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = aiDifferentiatorData.capabilities[activeIdx];

  return (
    <section
      id="clinicpro-ai"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={
            <AutoAwesomeOutlinedIcon
              sx={{ fontSize: 14, color: "#6D28D9" }}
              aria-hidden="true"
            />
          }
          label={aiDifferentiatorData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {aiDifferentiatorData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {aiDifferentiatorData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-md">
          <img
            src={assetUrl("/images/clinicpro/ai-scribe.jpg")}
            alt="ClinicPro AI clinical documentation copilot"
            loading="lazy"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#5EEAD4]">
              {active.previewBadge}
            </div>
            <p className="mt-1.5 text-[12px] text-slate-200">{active.previewPrompt}</p>
            <p className="mt-2 rounded-[8px] bg-[#0F766E]/30 p-2.5 text-[12px] text-white">
              {active.previewOutput}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {aiDifferentiatorData.capabilities.map((cap, idx) => {
            const isSelected = idx === activeIdx;
            const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : "#6D28D9";
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="flex w-full cursor-pointer items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 text-left shadow-xs"
                style={{ borderColor: isSelected ? accent : `${accent}35` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <ClinicProIcon name={cap.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {cap.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {cap.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
