import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { trustAdoptionData } from "./data";

type TrustTab = "trust" | "adoption" | "availability";

const TRUST_TABS: readonly { id: TrustTab; label: string }[] = [
  { id: "trust", label: "Enterprise Trust" },
  { id: "adoption", label: "4-Phase Adoption" },
  { id: "availability", label: "Availability & Pilot" },
];

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C", "#1D4ED8", "#0F766E"];

export default function TrustAdoptionDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TrustTab>("trust");

  return (
    <section
      id="nexdrift-trust"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <VerifiedUserOutlinedIcon
                  sx={{ fontSize: 15, color: "#C2410C" }}
                  aria-hidden="true"
                />
              }
              label={trustAdoptionData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {trustAdoptionData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {trustAdoptionData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={TRUST_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="nexDriftTrustTabPill"
            ariaLabel="Enterprise trust and adoption views"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "trust" && (
              <motion.div
                key="trust"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="grid grid-cols-4 gap-4">
                  {trustAdoptionData.trustPillars.map((p, idx) => {
                    const accent = ACCENTS[idx % ACCENTS.length];
                    return (
                      <motion.div
                        key={p.title}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="sm">
                          <NexDriftIcon name={p.icon} size={15} />
                        </PlatformIconTile>
                        <h3 className="mt-3.5 font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {p.title}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {p.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--surface-solid)] px-5 py-3.5 dark:border-slate-700/80">
                  <span className="font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                    Sovereign Deployment Ready:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {trustAdoptionData.deploymentSpecs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-[11.5px] font-semibold text-[#334155] dark:text-slate-200"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "adoption" && (
              <motion.div
                key="adoption"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="grid grid-cols-4 gap-4">
                  {trustAdoptionData.adoptionPath.map((phase, idx) => {
                    const accent = ACCENTS[idx % ACCENTS.length];
                    return (
                      <motion.div
                        key={phase.step}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <span
                          className="inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white"
                          style={{ backgroundColor: accent }}
                        >
                          Phase {phase.step}
                        </span>
                        <h3 className="mt-3 font-display text-[16.5px] font-bold text-[#0F172A] dark:text-white">
                          {phase.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {phase.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {trustAdoptionData.valueCards.map((v, idx) => {
                    const accent = ACCENTS[idx % ACCENTS.length];
                    return (
                      <div
                        key={v.title}
                        className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="sm">
                          <NexDriftIcon name={v.icon} size={15} />
                        </PlatformIconTile>
                        <div>
                          <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                            {v.title}
                          </div>
                          <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                            {v.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "availability" && (
              <motion.div
                key="availability"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-6"
              >
                <div
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                  style={{ borderColor: "#0F766E38" }}
                >
                  <div className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                    Available Today
                  </div>
                  <ul className="mt-4 grid grid-cols-2 gap-2.5">
                    {trustAdoptionData.availableToday.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[12.5px] font-medium text-[#334155] dark:text-slate-200"
                      >
                        <CheckIcon
                          sx={{ fontSize: 15, color: "#0F766E" }}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                    Qualified Pilot Roadmap
                  </div>
                  <ul className="mt-4 grid grid-cols-2 gap-2.5">
                    {trustAdoptionData.pilotRoadmap.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[12.5px] font-medium text-[#334155] dark:text-slate-200"
                      >
                        <CheckIcon
                          sx={{ fontSize: 15, color: "#1D4ED8" }}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11.5px] text-[#64748B] dark:text-slate-400">
                    {trustAdoptionData.roadmapNote}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
