import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { clinicTypesData } from "./data";

type ViewMode = "specialties" | "challenges";

const MODE_TABS: readonly { id: ViewMode; label: string }[] = [
  { id: "specialties", label: "GP, Dental & Wellness" },
  { id: "challenges", label: "Why Clinics Switch" },
];

export default function ClinicTypesDesktop() {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<ViewMode>("specialties");

  return (
    <section
      id="clinicpro-types"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <MedicalServicesOutlinedIcon
                  sx={{ fontSize: 15, color: "#1D4ED8" }}
                  aria-hidden="true"
                />
              }
              label={clinicTypesData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {clinicTypesData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {clinicTypesData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={MODE_TABS}
            activeId={viewMode}
            onChange={setViewMode}
            layoutId="clinicTypesModePill"
            ariaLabel="ClinicPro overview mode"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {viewMode === "specialties" ? (
              <motion.div
                key="specialties"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-6"
              >
                {clinicTypesData.specialties.map((spec, idx) => (
                  <motion.article
                    key={spec.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    transition={{
                      opacity: { duration: 0.32, delay: idx * 0.06 },
                      y: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className="group flex flex-col overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_20px_42px_-12px_rgba(15,23,42,0.2)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                    style={{ borderColor: `${spec.accent}38` }}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={assetUrl(spec.image)}
                        alt={spec.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2545]/75 via-[#0B2545]/15 to-transparent"
                      />
                      <span
                        className="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold text-white shadow-xs backdrop-blur-md"
                        style={{ backgroundColor: `${spec.accent}EB` }}
                      >
                        {spec.tagline}
                      </span>
                      <div className="absolute right-4 bottom-3 left-4 flex items-center gap-2.5 text-white">
                        <PlatformIconTile color={spec.accent} size="sm">
                          <ClinicProIcon name={spec.icon} size={15} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[18px] font-extrabold leading-tight">
                          {spec.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                        {spec.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                        {spec.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[12.5px] font-medium text-[#334155] dark:text-slate-200"
                          >
                            <CheckIcon
                              sx={{ fontSize: 15, color: spec.accent }}
                              className="mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="challenges"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-5"
              >
                {clinicTypesData.challenges.map((ch, idx) => (
                  <motion.div
                    key={ch.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    transition={{
                      opacity: { duration: 0.28, delay: idx * 0.045 },
                      y: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                    style={{ borderColor: `${ch.accent}38` }}
                  >
                    <div className="flex items-center gap-3">
                      <PlatformIconTile color={ch.accent} size="md">
                        <ClinicProIcon name={ch.icon} size={18} />
                      </PlatformIconTile>
                      <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                        {ch.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-[#475569] dark:text-slate-300">
                      {ch.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
