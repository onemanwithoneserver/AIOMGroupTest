import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

type CapTab = "capabilities" | "sensors";

const CAP_TABS: readonly { id: CapTab; label: string }[] = [
  { id: "capabilities", label: "6 Core Capabilities" },
  { id: "sensors", label: "Multi-Modal Sensor Array" },
];

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function CoreCapabilitiesDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CapTab>("capabilities");

  return (
    <section
      id="biogate-capabilities"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <SensorsOutlinedIcon
                  sx={{ fontSize: 15, color: "#1D4ED8" }}
                  aria-hidden="true"
                />
              }
              label={coreCapabilitiesData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {coreCapabilitiesData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {coreCapabilitiesData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={CAP_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="bioGateCapTabPill"
            ariaLabel="BIOGATE core capabilities and sensors"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "capabilities" ? (
              <motion.div
                key="capabilities"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-5"
              >
                {coreCapabilitiesData.capabilities.map((cap, idx) => {
                  const accent = ACCENTS[idx % ACCENTS.length];
                  return (
                    <motion.div
                      key={cap.num}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.04 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      className="flex flex-col rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center justify-between">
                        <PlatformIconTile color={accent} size="md">
                          <BioGateIcon name={cap.icon} size={18} />
                        </PlatformIconTile>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold"
                          style={{ backgroundColor: `${accent}16`, color: accent }}
                        >
                          {cap.num}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                        {cap.desc}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {cap.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="sensors"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 items-stretch gap-6"
              >
                <div className="col-span-5 overflow-hidden rounded-[14px] border border-[#CBD5E1]/75 bg-slate-950 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)] dark:border-slate-700/80">
                  <div className="relative h-full min-h-[300px] w-full overflow-hidden">
                    <img
                      src={assetUrl("/images/biogate/airport-screening.jpg")}
                      alt="BIOGATE 2035 contactless airport biosecurity corridor"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/88 via-[#0B2545]/25 to-transparent" />
                    <div className="absolute right-5 bottom-5 left-5 text-white">
                      <span className="inline-flex rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        Zero-Contact Walkway
                      </span>
                      <div className="mt-1.5 font-display text-[17px] font-extrabold">
                        6 Synchronized Sensing Modalities
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-7 grid grid-cols-2 gap-4">
                  {coreCapabilitiesData.sensors.map((s, idx) => {
                    const accent = ACCENTS[idx % ACCENTS.length];
                    return (
                      <motion.div
                        key={s.name}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <div className="flex items-center gap-3">
                          <PlatformIconTile color={accent} size="sm">
                            <BioGateIcon name={s.icon} size={15} />
                          </PlatformIconTile>
                          <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                            {s.name}
                          </h3>
                        </div>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {s.signal}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
