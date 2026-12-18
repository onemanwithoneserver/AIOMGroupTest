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

export default function CoreCapabilitiesTablet() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CapTab>("operations");

  return (
    <section
      id="clinicpro-capabilities"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={
            <DashboardCustomizeOutlinedIcon
              sx={{ fontSize: 15, color: "#0F766E" }}
              aria-hidden="true"
            />
          }
          label={coreCapabilitiesData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {coreCapabilitiesData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {coreCapabilitiesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <PlatformSegmentedTabs
            tabs={CAP_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="clinicProCapTabTablet"
            ariaLabel="ClinicPro capability groups"
            compact
          />
        </div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === "operations" ? (
              <motion.div
                key="operations"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-xs"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div className="flex items-center gap-2.5">
                    <PlatformIconTile color="#1D4ED8" size="sm">
                      <ClinicProIcon name={coreCapabilitiesData.clinicalOperations.icon} size={15} />
                    </PlatformIconTile>
                    <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                      {coreCapabilitiesData.clinicalOperations.title}
                    </h3>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {coreCapabilitiesData.clinicalOperations.modules.map((mod) => (
                      <div
                        key={mod}
                        className="flex items-center gap-1.5 rounded-[8px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-2.5 py-2 text-[12px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                      >
                        <CheckIcon sx={{ fontSize: 13, color: "#1D4ED8" }} aria-hidden="true" />
                        <span className="truncate">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-xs"
                  style={{ borderColor: "#0F766E38" }}
                >
                  <div className="flex items-center gap-2.5">
                    <PlatformIconTile color="#0F766E" size="sm">
                      <ClinicProIcon name={coreCapabilitiesData.inventoryManagement.icon} size={15} />
                    </PlatformIconTile>
                    <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                      {coreCapabilitiesData.inventoryManagement.title}
                    </h3>
                  </div>
                  <div className="mt-3.5 grid grid-cols-3 gap-2">
                    {coreCapabilitiesData.inventoryManagement.modules.map((mod) => (
                      <div
                        key={mod}
                        className="flex items-center gap-1.5 rounded-[8px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-2.5 py-2 text-[12px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                      >
                        <CheckIcon sx={{ fontSize: 13, color: "#0F766E" }} aria-hidden="true" />
                        <span className="truncate">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="intelligence"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-3 gap-4"
              >
                {coreCapabilitiesData.intelligencePillars.map((pillar, idx) => {
                  const accent = idx === 0 ? "#0F766E" : idx === 1 ? "#1D4ED8" : "#6D28D9";
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-xs"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center gap-2.5">
                        <PlatformIconTile color={accent} size="sm">
                          <ClinicProIcon name={pillar.icon} size={15} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <ul className="mt-3.5 space-y-2 border-t border-[var(--border)] pt-3">
                        {pillar.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[12px] font-medium text-[#334155] dark:text-slate-200"
                          >
                            <CheckIcon sx={{ fontSize: 14, color: accent }} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
