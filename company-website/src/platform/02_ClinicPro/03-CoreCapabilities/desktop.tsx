import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

type CapTab = "operations" | "intelligence";

const CAP_TABS: readonly { id: CapTab; label: string }[] = [
  { id: "operations", label: "Operations & Inventory" },
  { id: "intelligence", label: "Intelligence & Admin" },
];

export default function CoreCapabilitiesDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CapTab>("operations");

  return (
    <section
      id="clinicpro-capabilities"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[650px]">
            <PlatformEyebrowPill
              icon={
                <DashboardCustomizeOutlinedIcon
                  sx={{ fontSize: 15, color: "#0F766E" }}
                  aria-hidden="true"
                />
              }
              label={coreCapabilitiesData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {coreCapabilitiesData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {coreCapabilitiesData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={CAP_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="clinicProCapTabPill"
            ariaLabel="ClinicPro capability groups"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "operations" ? (
              <motion.div
                key="operations"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 gap-6"
              >
                {/* 14-Module Clinical Operations */}
                <div
                  className="col-span-8 rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                    <div className="flex items-center gap-3">
                      <PlatformIconTile color="#1D4ED8" size="md">
                        <ClinicProIcon
                          name={coreCapabilitiesData.clinicalOperations.icon}
                          size={18}
                        />
                      </PlatformIconTile>
                      <div>
                        <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                          {coreCapabilitiesData.clinicalOperations.title}
                        </h3>
                        <p className="text-[12px] text-[#64748B] dark:text-slate-400">
                          End-to-end outpatient, queue, consultation & billing flow
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#1D4ED8]/10 px-3 py-1 text-[11px] font-bold text-[#1D4ED8] dark:bg-sky-950 dark:text-sky-300">
                      {coreCapabilitiesData.clinicalOperations.modules.length} Modules
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    {coreCapabilitiesData.clinicalOperations.modules.map((mod) => (
                      <motion.div
                        key={mod}
                        whileHover={reducedMotion ? undefined : { y: -2 }}
                        transition={{ type: "spring", stiffness: 360, damping: 24 }}
                        className="flex items-center gap-2 rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-3 py-2.5 text-[12.5px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                      >
                        <CheckIcon
                          sx={{ fontSize: 14, color: "#1D4ED8" }}
                          className="shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{mod}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Inventory Management */}
                <div
                  className="col-span-4 flex flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                  style={{ borderColor: "#0F766E38" }}
                >
                  <div>
                    <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
                      <PlatformIconTile color="#0F766E" size="md">
                        <ClinicProIcon
                          name={coreCapabilitiesData.inventoryManagement.icon}
                          size={18}
                        />
                      </PlatformIconTile>
                      <div>
                        <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                          {coreCapabilitiesData.inventoryManagement.title}
                        </h3>
                        <p className="text-[12px] text-[#64748B] dark:text-slate-400">
                          Pharmacy & clinic consumables control
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5">
                      {coreCapabilitiesData.inventoryManagement.modules.map((mod) => (
                        <motion.div
                          key={mod}
                          whileHover={reducedMotion ? undefined : { x: 3 }}
                          className="flex items-center gap-2.5 rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-3.5 py-2.5 text-[13px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                        >
                          <CheckIcon
                            sx={{ fontSize: 15, color: "#0F766E" }}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          <span>{mod}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-[10px] bg-[linear-gradient(135deg,#0B2545_0%,#0F766E_100%)] p-4 text-white">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
                      Real-Time Dispensing Sync
                    </div>
                    <p className="mt-1 text-[12px] leading-relaxed text-sky-100/90">
                      Every prescription & retail item updates stock levels and batch expiry automatically.
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="intelligence"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-6"
              >
                {coreCapabilitiesData.intelligencePillars.map((pillar, idx) => {
                  const accent = idx === 0 ? "#0F766E" : idx === 1 ? "#1D4ED8" : "#6D28D9";
                  return (
                    <motion.div
                      key={pillar.title}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.05 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center gap-3">
                        <PlatformIconTile color={accent} size="md">
                          <ClinicProIcon name={pillar.icon} size={18} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                          {pillar.title}
                        </h3>
                      </div>

                      <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4">
                        {pillar.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-[13px] font-medium text-[#334155] dark:text-slate-200"
                          >
                            <CheckIcon
                              sx={{ fontSize: 15, color: accent }}
                              className="shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
