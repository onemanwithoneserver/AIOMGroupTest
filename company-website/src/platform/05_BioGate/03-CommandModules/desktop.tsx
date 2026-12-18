import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import RadarOutlinedIcon from "@mui/icons-material/RadarOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { commandModulesData } from "./data";

const MODULE_ACCENTS = [
  "#1D4ED8",
  "#0F766E",
  "#0369A1",
  "#6D28D9",
  "#C2410C",
  "#0F766E",
  "#1D4ED8",
  "#BE123C",
];

function getModulePhoto(id: string): string {
  if (id === "twin") return "/images/biogate/digital-twin-terminal.jpg";
  if (id === "live" || id === "multigate") return "/images/biogate/airport-screening.jpg";
  return "/images/biogate/airport-command.jpg";
}

export default function CommandModulesDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % commandModulesData.modules.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused]);

  const active = commandModulesData.modules[activeIdx];
  const activeAccent = MODULE_ACCENTS[activeIdx % MODULE_ACCENTS.length];
  const activePhoto = getModulePhoto(active.id);

  return (
    <section
      id="biogate-modules"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]"
      >
        <div className="max-w-[680px]">
          <PlatformEyebrowPill
            icon={
              <RadarOutlinedIcon
                sx={{ fontSize: 15, color: "#0F766E" }}
                aria-hidden="true"
              />
            }
            label={commandModulesData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {commandModulesData.titleStart}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {commandModulesData.titleAccent}
            </span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-12 items-stretch gap-6">
          {/* Left: Interactive 8-Module Selector Grid */}
          <div className="col-span-7 grid grid-cols-2 gap-3.5">
            {commandModulesData.modules.map((mod, idx) => {
              const accent = MODULE_ACCENTS[idx % MODULE_ACCENTS.length];
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="flex cursor-pointer items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 text-left transition-all"
                  style={{
                    borderColor: isSelected ? accent : `${accent}35`,
                    boxShadow: isSelected
                      ? `0 16px 34px -12px ${accent}42, 0 0 0 1px ${accent}`
                      : "0 8px 22px -12px rgba(15,23,42,0.1)",
                  }}
                >
                  <PlatformIconTile color={accent} size="sm">
                    <BioGateIcon name={mod.icon} size={15} />
                  </PlatformIconTile>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                        {mod.title}
                      </span>
                      <span
                        className="shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-bold"
                        style={{
                          backgroundColor: `${accent}16`,
                          color: accent,
                        }}
                      >
                        {mod.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                      {mod.desc}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Synchronized Photo-Driven Command Inspector */}
          <div className="col-span-5 flex flex-col overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-[0_26px_60px_-20px_rgba(11,30,71,0.55)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto}
                  src={assetUrl(activePhoto)}
                  alt={active.title}
                  initial={reducedMotion ? false : { opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/30 to-transparent" />
              <span
                className="absolute top-3.5 left-4 rounded-full px-3 py-0.5 text-[10.5px] font-bold text-white shadow-xs"
                style={{ backgroundColor: activeAccent }}
              >
                {active.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center gap-3">
                    <PlatformIconTile color={activeAccent} size="md">
                      <BioGateIcon name={active.icon} size={18} />
                    </PlatformIconTile>
                    <div>
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                        Module 0{activeIdx + 1} of 08
                      </div>
                      <h3 className="font-display text-[19px] font-extrabold text-white">
                        {active.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3.5 text-[13.5px] leading-[1.68] text-slate-200">
                    {active.detail}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-4 text-[11px] font-semibold text-[#5EEAD4]">
                <span>BIOGATE 2035 Live Telemetry</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#5EEAD4]" />
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
