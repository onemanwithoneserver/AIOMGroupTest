import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import { ClinicProIcon } from "../shared";
import { clinicTypesData } from "./data";

const CLINICPRO_SECTIONS = [
  { id: "clinicpro-types", label: "Clinic Types", accent: "#1D4ED8" },
  { id: "clinicpro-capabilities", label: "Capabilities", accent: "#0F766E" },
  { id: "clinicpro-ai", label: "AI Administration", accent: "#0F766E" },
  { id: "clinicpro-multibranch", label: "Multi-Branch", accent: "#1D4ED8" },
  { id: "clinicpro-rollout", label: "Rollout & Advantage", accent: "#0F766E" },
] as const;

type ViewMode = "specialties" | "challenges";

export default function ClinicTypesDesktop({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<ViewMode>("specialties");

  return (
    <>
      <PlatformFloatingNav
        productName="ClinicPro"
        productAccent="#0F766E"
        heroId="clinicpro-hero"
        endSectionId="clinicpro-rollout"
        sections={CLINICPRO_SECTIONS}
        layoutId="clinicProQuickNavPill"
        onNavigate={onNavigate}
      />

      <section
        id="clinicpro-types"
        className="relative scroll-mt-[68px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <div className="max-w-[660px]">
              <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                {clinicTypesData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
                {clinicTypesData.titleLead}{" "}
                <span className="text-[#1D4ED8] dark:text-sky-400">
                  {clinicTypesData.titleAccent}
                </span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
                {clinicTypesData.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="ClinicPro overview mode"
              className="inline-flex items-center gap-1 rounded-full border border-[#DCE7F6] bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
            >
              {([
                { id: "specialties", label: "GP, Dental & Wellness" },
                { id: "challenges", label: "Why Clinics Switch" },
              ] as const).map((tab) => {
                const isSelected = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setViewMode(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                      isSelected
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="clinicTypesModePill"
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
              {viewMode === "specialties" ? (
                <motion.div
                  key="specialties"
                  role="tabpanel"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-3 gap-6"
                >
                  {clinicTypesData.specialties.map((spec) => (
                    <div
                      key={spec.id}
                      className="flex flex-col rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                      style={{
                        borderTopWidth: "4px",
                        borderTopColor: spec.accent,
                      }}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                          style={{ backgroundColor: spec.accent }}
                        >
                          <ClinicProIcon name={spec.icon} size={22} />
                        </span>
                        <div>
                          <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                            {spec.name}
                          </h3>
                          <div
                            className="text-[11.5px] font-bold"
                            style={{ color: spec.accent }}
                          >
                            {spec.tagline}
                          </div>
                        </div>
                      </div>

                      <p className="mt-3.5 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                        {spec.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#E1E9F5] pt-4 dark:border-slate-800">
                        {spec.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#334155] dark:text-slate-200"
                          >
                            <span
                              className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-white"
                              style={{ backgroundColor: spec.accent }}
                            >
                              <CheckIcon sx={{ fontSize: 11 }} aria-hidden="true" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="challenges"
                  role="tabpanel"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-4 text-[14px] font-semibold text-[#334155] dark:text-slate-200">
                    Fragmentation costs productivity, patient experience,
                    profitability, and management control:
                  </div>
                  <div className="grid grid-cols-3 gap-5">
                    {clinicTypesData.challenges.map((c) => (
                      <div
                        key={c.title}
                        className="rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                        style={{
                          borderTopWidth: "3px",
                          borderTopColor: c.accent,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                            style={{ backgroundColor: c.accent }}
                          >
                            <ClinicProIcon name={c.icon} size={20} />
                          </span>
                          <h3 className="font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                            {c.title}
                          </h3>
                        </div>
                        <p className="mt-3 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                          {c.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
