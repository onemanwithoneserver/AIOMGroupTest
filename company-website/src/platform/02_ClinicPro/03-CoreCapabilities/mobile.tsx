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
  { id: "operations", label: "Operations" },
  { id: "intelligence", label: "Intelligence" },
];

export default function CoreCapabilitiesMobile() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CapTab>("operations");

  return (
    <section
      id="clinicpro-capabilities"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={
            <DashboardCustomizeOutlinedIcon
              sx={{ fontSize: 14, color: "#0F766E" }}
              aria-hidden="true"
            />
          }
          label={coreCapabilitiesData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {coreCapabilitiesData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {coreCapabilitiesData.titleAccent}
          </span>
        </h2>

        <div className="mt-4">
          <PlatformSegmentedTabs
            tabs={CAP_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="clinicProCapTabMobile"
            ariaLabel="ClinicPro capability groups"
            compact
          />
        </div>

        <div className="mt-5">
          <AnimatePresence mode="wait">
            {activeTab === "operations" ? (
              <motion.div
                key="operations"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-3.5"
              >
                <div
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div className="flex items-center gap-2.5">
                    <PlatformIconTile color="#1D4ED8" size="sm">
                      <ClinicProIcon name={coreCapabilitiesData.clinicalOperations.icon} size={14} />
                    </PlatformIconTile>
                    <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                      {coreCapabilitiesData.clinicalOperations.title}
                    </h3>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {coreCapabilitiesData.clinicalOperations.modules.map((mod) => (
                      <div
                        key={mod}
                        className="flex items-center gap-1.5 rounded-[8px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-2.5 py-2 text-[11.5px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                      >
                        <CheckIcon sx={{ fontSize: 12, color: "#1D4ED8" }} aria-hidden="true" />
                        <span className="truncate">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                  style={{ borderColor: "#0F766E38" }}
                >
                  <div className="flex items-center gap-2.5">
                    <PlatformIconTile color="#0F766E" size="sm">
                      <ClinicProIcon name={coreCapabilitiesData.inventoryManagement.icon} size={14} />
                    </PlatformIconTile>
                    <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                      {coreCapabilitiesData.inventoryManagement.title}
                    </h3>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {coreCapabilitiesData.inventoryManagement.modules.map((mod) => (
                      <div
                        key={mod}
                        className="flex items-center gap-2 rounded-[8px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-3 py-2 text-[12px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                      >
                        <CheckIcon sx={{ fontSize: 13, color: "#0F766E" }} aria-hidden="true" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="intelligence"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                {coreCapabilitiesData.intelligencePillars.map((pillar, idx) => {
                  const accent = idx === 0 ? "#0F766E" : idx === 1 ? "#1D4ED8" : "#6D28D9";
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center gap-2.5">
                        <PlatformIconTile color={accent} size="sm">
                          <ClinicProIcon name={pillar.icon} size={14} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <ul className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-2.5">
                        {pillar.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[12px] text-[#334155] dark:text-slate-200"
                          >
                            <CheckIcon sx={{ fontSize: 13, color: accent }} aria-hidden="true" />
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
