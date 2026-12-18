import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { CampusXIcon } from "../shared";
import { studentLifecycleData } from "./data";

export default function StudentLifecycleDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % studentLifecycleData.stages.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused]);

  const active = studentLifecycleData.stages[activeIdx];

  return (
    <section
      id="campusx-lifecycle"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]"
      >
        <div className="max-w-[680px]">
          <PlatformEyebrowPill
            icon={
              <SchoolOutlinedIcon
                sx={{ fontSize: 15, color: "#1D4ED8" }}
                aria-hidden="true"
              />
            }
            label={studentLifecycleData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {studentLifecycleData.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {studentLifecycleData.titleAccent}
            </span>
          </h2>
        </div>

        {/* 6-Stage Student Lifecycle Stepper */}
        <div className="mt-8">
          <div className="grid grid-cols-6 gap-3">
            {studentLifecycleData.stages.map((stage, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="cursor-pointer rounded-[14px] border bg-[var(--surface-solid)] p-4 text-left transition-all"
                  style={{
                    borderColor: isSelected ? stage.accent : `${stage.accent}35`,
                    boxShadow: isSelected
                      ? `0 16px 34px -12px ${stage.accent}42, 0 0 0 1px ${stage.accent}`
                      : "0 8px 22px -12px rgba(15,23,42,0.1)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <PlatformIconTile color={stage.accent} size="sm">
                      <CampusXIcon name={stage.icon} size={15} />
                    </PlatformIconTile>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold"
                      style={{
                        backgroundColor: `${stage.accent}16`,
                        color: stage.accent,
                      }}
                    >
                      {stage.num}
                    </span>
                  </div>
                  <div className="mt-3 font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {stage.shortTitle}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-[#64748B] dark:text-slate-400">
                    {stage.tagline}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Campus Photo + Live Capabilities Inspector */}
        <div className="mt-6 grid grid-cols-12 items-stretch gap-6">
          <div className="col-span-5 overflow-hidden rounded-[14px] border border-[#CBD5E1]/75 bg-slate-950 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.2)] dark:border-slate-700/80">
            <div className="relative h-full min-h-[250px] w-full overflow-hidden">
              <img
                src={assetUrl("/images/campusx/university-campus.jpg")}
                alt="Modern connected university campus powered by Campus-X"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/88 via-[#0B2545]/25 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 text-white">
                <span
                  className="inline-flex rounded-full px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: active.accent }}
                >
                  Stage {active.num} · {active.tagline}
                </span>
                <div className="mt-1.5 font-display text-[18px] font-extrabold">
                  {active.title}
                </div>
              </div>
            </div>
          </div>

          <div
            className="col-span-7 flex flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
            style={{ borderColor: `${active.accent}38` }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.num}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-3">
                    <PlatformIconTile color={active.accent} size="md">
                      <CampusXIcon name={active.icon} size={18} />
                    </PlatformIconTile>
                    <div>
                      <div
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: active.accent }}
                      >
                        Stage {active.num} of 06
                      </div>
                      <h3 className="font-display text-[18.5px] font-extrabold text-[#0F172A] dark:text-white">
                        {active.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                    style={{ backgroundColor: active.accent }}
                  >
                    {active.capabilities.length} Capabilities
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {active.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2.5 rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] p-3 text-[13px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                    >
                      <CheckIcon
                        sx={{ fontSize: 16, color: active.accent }}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
