import { useEffect, useState } from "react";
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

export default function AiDifferentiatorDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % aiDifferentiatorData.capabilities.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused]);

  const active = aiDifferentiatorData.capabilities[activeIdx];
  const activeAccent = activeIdx === 0 ? "#1D4ED8" : activeIdx === 1 ? "#0F766E" : "#6D28D9";

  return (
    <section
      id="clinicpro-ai"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]"
      >
        <div className="grid grid-cols-12 items-center gap-12 xl:gap-14">
          {/* Left: Photo-Integrated Dark AI Command Preview */}
          <div className="col-span-5">
            <div className="overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-[0_26px_60px_-20px_rgba(11,30,71,0.55)]">
              {/* Editorial AI Copilot Photo Strip */}
              <div className="relative aspect-[16/8] w-full overflow-hidden">
                <img
                  src={assetUrl("/images/clinicpro/ai-scribe.jpg")}
                  alt="ClinicPro AI clinical documentation copilot"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/45 to-transparent"
                />
                <div className="absolute right-5 bottom-3 left-5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <PlatformIconTile color={activeAccent} size="sm">
                      <ClinicProIcon name={active.icon} size={15} />
                    </PlatformIconTile>
                    <div>
                      <div className="font-display text-[14.5px] font-bold text-white">
                        {active.title}
                      </div>
                      <div className="text-[10.5px] font-semibold text-[#5EEAD4]">
                        {active.previewBadge}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[9, 16, 11, 19, 12].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={
                          reducedMotion ? undefined : { scaleY: [0.5, 1.15, 0.6] }
                        }
                        transition={{
                          duration: 1.2,
                          delay: i * 0.14,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{ height: h }}
                        className="w-1 rounded-full bg-[#5EEAD4]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Animated Live Prompt / Output Body */}
              <div className="p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3"
                  >
                    <div className="rounded-[10px] border border-white/12 bg-white/[0.06] p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-sky-300">
                        Input Prompt
                      </div>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-white/95">
                        {active.previewPrompt}
                      </p>
                    </div>

                    <div className="rounded-[10px] border border-[#5EEAD4]/25 bg-[#0F766E]/20 p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
                        ClinicPro AI Output
                      </div>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-white">
                        {active.previewOutput}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px] font-semibold text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
                        {active.previewFooter}
                      </span>
                      <span className="font-mono text-[10px] text-[#5EEAD4]">
                        0{activeIdx + 1} / 03
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Editorial Column + Interactive 3-Card Selector */}
          <div className="col-span-7">
            <PlatformEyebrowPill
              icon={
                <AutoAwesomeOutlinedIcon
                  sx={{ fontSize: 15, color: "#6D28D9" }}
                  aria-hidden="true"
                />
              }
              label={aiDifferentiatorData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {aiDifferentiatorData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {aiDifferentiatorData.titleAccent}
              </span>
            </h2>

            <div className="mt-6 space-y-3.5">
              {aiDifferentiatorData.capabilities.map((cap, idx) => {
                const isSelected = idx === activeIdx;
                const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : "#6D28D9";
                return (
                  <motion.button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    whileHover={reducedMotion ? undefined : { x: 4 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className={`relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] p-5 text-left transition-shadow ${
                      isSelected
                        ? "shadow-[0_18px_38px_-14px_rgba(15,23,42,0.2)]"
                        : "shadow-[0_8px_22px_-12px_rgba(15,23,42,0.1)] hover:shadow-[0_14px_30px_-12px_rgba(15,23,42,0.16)]"
                    }`}
                    style={{
                      borderColor: isSelected ? accent : `${accent}35`,
                      boxShadow: isSelected
                        ? `0 0 0 1px ${accent}, 0 18px 36px -14px ${accent}38`
                        : undefined,
                    }}
                  >
                    <PlatformIconTile color={accent} size="md">
                      <ClinicProIcon name={cap.icon} size={18} />
                    </PlatformIconTile>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                          {cap.title}
                        </h3>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
                          style={{
                            backgroundColor: `${accent}16`,
                            color: accent,
                          }}
                        >
                          {cap.previewBadge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                        {cap.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <p className="mt-4 text-[12px] text-[#64748B] dark:text-slate-400">
              {aiDifferentiatorData.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
