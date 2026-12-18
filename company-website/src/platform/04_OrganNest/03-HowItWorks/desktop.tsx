import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { howOrganNestData } from "./data";

const STEP_ACCENTS = ["#0F766E", "#1D4ED8", "#0369A1", "#6D28D9", "#C2410C"];

export default function HowItWorksDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const activeStep = howOrganNestData.steps[activeIdx];
  const activeAccent = STEP_ACCENTS[activeIdx % STEP_ACCENTS.length];
  const progressPct = ((activeIdx + 1) / howOrganNestData.steps.length) * 100;

  return (
    <section
      id="organnest-how"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="max-w-[680px]">
          <PlatformEyebrowPill
            icon={
              <LocalShippingOutlinedIcon
                sx={{ fontSize: 15, color: "#1D4ED8" }}
                aria-hidden="true"
              />
            }
            label={howOrganNestData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {howOrganNestData.titleStart}
            <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
              {howOrganNestData.titleAccent}
            </span>
          </h2>
        </div>

        {/* 5-Step Connected Progress Rail */}
        <div className="mt-8">
          <div className="mb-3 h-[3px] w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, #0F766E 0%, ${activeAccent} 100%)`,
              }}
            />
          </div>

          <div className="grid grid-cols-5 gap-3.5">
            {howOrganNestData.steps.map((step, idx) => {
              const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  className="cursor-pointer rounded-[14px] border bg-[var(--surface-solid)] p-4 text-left transition-all"
                  style={{
                    borderColor: isSelected ? accent : `${accent}35`,
                    boxShadow: isSelected
                      ? `0 16px 34px -12px ${accent}40, 0 0 0 1px ${accent}`
                      : "0 8px 22px -12px rgba(15,23,42,0.1)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <PlatformIconTile color={accent} size="sm">
                      <OrganNestIcon name={step.icon} size={15} />
                    </PlatformIconTile>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10.5px] font-extrabold"
                      style={{ backgroundColor: `${accent}16`, color: accent }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <div className="mt-3 font-display text-[14.5px] font-bold leading-snug text-[#0F172A] dark:text-white">
                    {step.title}
                  </div>
                  <p className="mt-1 text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                    {step.desc}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Farm-to-Home Inspector */}
        <div className="mt-6 grid grid-cols-12 items-stretch gap-6">
          <div className="col-span-5 overflow-hidden rounded-[14px] border border-[#CBD5E1]/75 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.15)] dark:border-slate-700/80">
            <img
              src={assetUrl("/images/organnest/farm-delivery.jpg")}
              alt="Direct farm-to-home fresh produce delivery"
              loading="lazy"
              className="h-full min-h-[210px] w-full object-cover"
            />
          </div>

          <div
            className="col-span-7 flex flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
            style={{ borderColor: `${activeAccent}38` }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.num}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center gap-3">
                  <PlatformIconTile color={activeAccent} size="md">
                    <OrganNestIcon name={activeStep.icon} size={18} />
                  </PlatformIconTile>
                  <div>
                    <div
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: activeAccent }}
                    >
                      {activeStep.tag}
                    </div>
                    <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                      {activeStep.num} · {activeStep.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-[14px] leading-[1.68] text-[#334155] dark:text-slate-200">
                  {activeStep.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-4 py-3 text-[12.5px] font-semibold text-[#0F766E] dark:border-slate-700/80 dark:text-teal-300">
              {howOrganNestData.callout}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
