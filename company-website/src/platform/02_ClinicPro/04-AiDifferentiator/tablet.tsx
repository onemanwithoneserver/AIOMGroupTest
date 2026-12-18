import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { aiDifferentiatorData } from "./data";

export default function AiDifferentiatorTablet() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const active = aiDifferentiatorData.capabilities[activeIdx];
  const activeAccent = activeIdx === 0 ? "#1D4ED8" : activeIdx === 1 ? "#0F766E" : "#6D28D9";

  return (
    <section
      id="clinicpro-ai"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={
            <AutoAwesomeOutlinedIcon
              sx={{ fontSize: 15, color: "#6D28D9" }}
              aria-hidden="true"
            />
          }
          label={aiDifferentiatorData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {aiDifferentiatorData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {aiDifferentiatorData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-12 gap-5">
          <div className="col-span-5 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-lg">
            <img
              src={assetUrl("/images/clinicpro/ai-scribe.jpg")}
              alt="ClinicPro AI clinical documentation copilot"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <PlatformIconTile color={activeAccent} size="sm">
                      <ClinicProIcon name={active.icon} size={14} />
                    </PlatformIconTile>
                    <div className="font-display text-[13.5px] font-bold">
                      {active.title}
                    </div>
                  </div>
                  <p className="rounded-[8px] bg-white/[0.07] p-2.5 text-[11.5px] text-slate-200">
                    {active.previewPrompt}
                  </p>
                  <p className="rounded-[8px] bg-[#0F766E]/25 p-2.5 text-[11.5px] text-white">
                    {active.previewOutput}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="col-span-7 space-y-3">
            {aiDifferentiatorData.capabilities.map((cap, idx) => {
              const isSelected = idx === activeIdx;
              const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : "#6D28D9";
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="flex w-full cursor-pointer items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 text-left shadow-xs transition-all"
                  style={{
                    borderColor: isSelected ? accent : `${accent}35`,
                  }}
                >
                  <PlatformIconTile color={accent} size="sm">
                    <ClinicProIcon name={cap.icon} size={15} />
                  </PlatformIconTile>
                  <div>
                    <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                      {cap.title}
                    </div>
                    <p className="mt-1 text-[12px] text-[#475569] dark:text-slate-300">
                      {cap.description}
                    </p>
                  </div>
                </button>
              );
            })}
            <p className="text-[11.5px] text-[#64748B] dark:text-slate-400">
              {aiDifferentiatorData.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
