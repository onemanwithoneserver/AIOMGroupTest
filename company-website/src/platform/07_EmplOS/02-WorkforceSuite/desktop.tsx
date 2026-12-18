import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { workforceSuiteData } from "./data";

type SuiteTab = "all" | "core" | "growth";

const SUITE_TABS: readonly { id: SuiteTab; label: string }[] = [
  { id: "all", label: "All 10 Modules" },
  { id: "core", label: "Core HR & Payroll (01–05)" },
  { id: "growth", label: "Finance, Growth & BI (06–10)" },
];

export default function WorkforceSuiteDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<SuiteTab>("all");

  const visibleModules =
    activeTab === "all"
      ? workforceSuiteData.modules
      : workforceSuiteData.modules.filter((m) => m.group === activeTab);

  return (
    <section
      id="emplos-suite"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <GroupsOutlinedIcon
                  sx={{ fontSize: 15, color: "#0F766E" }}
                  aria-hidden="true"
                />
              }
              label={workforceSuiteData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {workforceSuiteData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {workforceSuiteData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={SUITE_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="emplOSSuiteTabPill"
            ariaLabel="EmplOS module groups"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-5 lg:grid-cols-3"
            >
              {visibleModules.map((mod, idx) => (
                <motion.article
                  key={mod.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{
                    opacity: { duration: 0.28, delay: idx * 0.03 },
                    y: { type: "spring", stiffness: 320, damping: 24 },
                  }}
                  className="flex flex-col rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                  style={{ borderColor: `${mod.accent}38` }}
                >
                  <div className="flex items-center justify-between">
                    <PlatformIconTile color={mod.accent} size="md">
                      <EmplOSIcon name={mod.icon} size={18} />
                    </PlatformIconTile>
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold"
                      style={{ backgroundColor: `${mod.accent}16`, color: mod.accent }}
                    >
                      {mod.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                    {mod.desc}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
