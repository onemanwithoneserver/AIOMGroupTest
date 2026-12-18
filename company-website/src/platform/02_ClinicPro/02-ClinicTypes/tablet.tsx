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

export default function ClinicTypesTablet() {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<ViewMode>("specialties");

  return (
    <section
      id="clinicpro-types"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={
            <MedicalServicesOutlinedIcon
              sx={{ fontSize: 15, color: "#1D4ED8" }}
              aria-hidden="true"
            />
          }
          label={clinicTypesData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {clinicTypesData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {clinicTypesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <PlatformSegmentedTabs
            tabs={MODE_TABS}
            activeId={viewMode}
            onChange={setViewMode}
            layoutId="clinicTypesModeTablet"
            ariaLabel="ClinicPro overview mode"
            compact
          />
        </div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {viewMode === "specialties" ? (
              <motion.div
                key="specialties"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-3 gap-4"
              >
                {clinicTypesData.specialties.map((spec) => (
                  <article
                    key={spec.id}
                    className="overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${spec.accent}38` }}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={assetUrl(spec.image)}
                        alt={spec.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/75 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 flex items-center gap-2 text-white">
                        <PlatformIconTile color={spec.accent} size="sm">
                          <ClinicProIcon name={spec.icon} size={14} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[15px] font-bold">
                          {spec.name}
                        </h3>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                        {spec.summary}
                      </p>
                      <ul className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-3">
                        {spec.features.slice(0, 6).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-1.5 text-[11.5px] text-[#334155] dark:text-slate-200"
                          >
                            <CheckIcon
                              sx={{ fontSize: 13, color: spec.accent }}
                              className="mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="challenges"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {clinicTypesData.challenges.map((ch) => (
                  <div
                    key={ch.title}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-xs"
                    style={{ borderColor: `${ch.accent}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <PlatformIconTile color={ch.accent} size="sm">
                        <ClinicProIcon name={ch.icon} size={15} />
                      </PlatformIconTile>
                      <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                        {ch.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-[12.5px] text-[#475569] dark:text-slate-300">
                      {ch.detail}
                    </p>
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
