import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { ClinicProIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

type CapTab = "operations" | "intelligence";

export default function CoreCapabilitiesDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CapTab>("operations");

  return (
    <section
      id="clinicpro-capabilities"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-[650px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {coreCapabilitiesData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {coreCapabilitiesData.titleLead}{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                {coreCapabilitiesData.titleAccent}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              {coreCapabilitiesData.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="ClinicPro capability groups"
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE7F6] bg-[#F7FAFE] p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {([
              { id: "operations", label: "Operations & Inventory" },
              { id: "intelligence", label: "Intelligence & Admin" },
            ] as const).map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="clinicProCapTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeTab === "operations" ? (
              <motion.div
                key="operations"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-12 gap-6"
              >
                {/* Clinical Operations (14 modules) */}
                <div className="col-span-8 rounded-2xl border border-[#E1E9F5] border-t-4 border-t-[#1D4ED8] bg-[#F7FAFE] p-7 dark:border-slate-800 dark:bg-slate-900/75">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1D4ED8] text-white shadow-xs">
                      <ClinicProIcon
                        name={coreCapabilitiesData.clinicalOperations.icon}
                        size={20}
                      />
                    </span>
                    <div>
                      <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                        {coreCapabilitiesData.clinicalOperations.title}
                      </h3>
                      <div className="text-[12px] font-medium text-[#64748B] dark:text-slate-400">
                        14 connected front-desk, consultation & billing modules
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {coreCapabilitiesData.clinicalOperations.modules.map(
                      (mod, idx) => (
                        <motion.span
                          key={mod}
                          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: idx * 0.02 }}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#DCE7F6] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                          <span>{mod}</span>
                        </motion.span>
                      )
                    )}
                  </div>
                </div>

                {/* Inventory Management (5 modules) */}
                <div className="col-span-4 rounded-2xl border border-[#E1E9F5] border-t-4 border-t-[#16A34A] bg-[#F7FAFE] p-7 dark:border-slate-800 dark:bg-slate-900/75">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#16A34A] text-white shadow-xs">
                      <ClinicProIcon
                        name={coreCapabilitiesData.inventoryManagement.icon}
                        size={20}
                      />
                    </span>
                    <div>
                      <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                        {coreCapabilitiesData.inventoryManagement.title}
                      </h3>
                      <div className="text-[12px] font-medium text-[#64748B] dark:text-slate-400">
                        Medicine & supplement stock control
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    {coreCapabilitiesData.inventoryManagement.modules.map(
                      (mod) => (
                        <div
                          key={mod}
                          className="flex items-center gap-2.5 rounded-xl border border-[#DCE7F6] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        >
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#16A34A] text-white">
                            <CheckIcon sx={{ fontSize: 13 }} aria-hidden="true" />
                          </span>
                          <span>{mod}</span>
                        </div>
                      )
                    )}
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
                transition={{ duration: 0.25 }}
                className="grid grid-cols-3 gap-6"
              >
                {coreCapabilitiesData.intelligencePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex flex-col justify-between rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900/75"
                    style={{
                      borderTopWidth: "4px",
                      borderTopColor: pillar.accent,
                    }}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                          style={{ backgroundColor: pillar.accent }}
                        >
                          <ClinicProIcon name={pillar.icon} size={22} />
                        </span>
                        <h3 className="font-display text-[17.5px] font-extrabold text-[#0F172A] dark:text-white">
                          {pillar.title}
                        </h3>
                      </div>

                      <ul className="mt-5 space-y-2.5 border-t border-[#E1E9F5] pt-4 dark:border-slate-800">
                        {pillar.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#334155] dark:text-slate-200"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: pillar.accent }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
