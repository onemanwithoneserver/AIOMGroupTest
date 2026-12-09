import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { contactOffices, locationsMapHeader } from "./data";

export default function LocationsMapTablet() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeOffice =
    selectedId !== null
      ? contactOffices.find((o) => o.id === selectedId) ?? null
      : null;
  const isExpanded = activeOffice !== null;

  const layoutTransition = reducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 280, damping: 28 };

  return (
    <section
      id="locations-map"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto max-w-[960px] px-7">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <ScrollReveal className="max-w-[680px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
              <PublicOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              <span>{locationsMapHeader.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {locationsMapHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {locationsMapHeader.headlineAccent}
              </span>
            </h2>
          </ScrollReveal>

          {isExpanded && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <GridViewOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              <span>All Offices</span>
            </button>
          )}
        </div>

        <LayoutGroup id="locations-tablet-group">
          <div
            className={`grid items-start gap-5 ${
              isExpanded ? "grid-cols-[260px_minmax(0,1fr)]" : "grid-cols-1"
            }`}
          >
            <motion.div
              layout
              transition={layoutTransition}
              className={isExpanded ? "flex flex-col gap-2.5" : "grid grid-cols-2 gap-4"}
            >
              {contactOffices.map((office) => {
                const isSelected = activeOffice?.id === office.id;
                return (
                  <motion.article
                    key={office.id}
                    layout
                    transition={layoutTransition}
                    onClick={() => setSelectedId(office.id)}
                    className={`flex cursor-pointer flex-col rounded-xl border bg-white text-left transition-shadow dark:bg-slate-900/80 ${
                      isExpanded ? "p-3.5" : "p-5"
                    } ${
                      isSelected
                        ? "border-transparent shadow-md ring-2"
                        : "border-[#E1E9F5] dark:border-slate-800"
                    }`}
                    style={
                      isSelected
                        ? ({
                            borderLeftWidth: isExpanded ? "4px" : undefined,
                            borderLeftColor: isExpanded ? office.accent : undefined,
                            "--tw-ring-color": `${office.accent}55`,
                          } as React.CSSProperties)
                        : {
                            borderTopWidth: isExpanded ? "1px" : "3px",
                            borderTopColor: isExpanded ? undefined : office.accent,
                          }
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-display text-[12.5px] font-black text-white"
                          style={{ backgroundColor: office.accent }}
                        >
                          {office.code}
                        </span>
                        {isExpanded && (
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                              {office.country}
                            </h3>
                            <div
                              className="truncate text-[11.5px] font-semibold"
                              style={{ color: office.accent }}
                            >
                              {office.city}
                            </div>
                          </div>
                        )}
                      </div>

                      {isExpanded ? (
                        <ChevronRightIcon
                          sx={{
                            fontSize: 18,
                            color: isSelected ? office.accent : "#94A3B8",
                          }}
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            office.isExpanding
                              ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                              : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {office.status}
                        </span>
                      )}
                    </div>

                    {!isExpanded && (
                      <>
                        <h3 className="mt-3.5 font-display text-[19px] font-bold text-[#0F172A] dark:text-white">
                          {office.country}
                        </h3>
                        <div
                          className="mt-0.5 text-[12.5px] font-bold"
                          style={{ color: office.accent }}
                        >
                          {office.role}
                        </div>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
                          {office.address}
                        </p>
                      </>
                    )}
                  </motion.article>
                );
              })}
            </motion.div>

            <AnimatePresence mode="wait">
              {activeOffice && (
                <motion.div
                  key={activeOffice.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 10 }}
                  transition={{ duration: 0.24 }}
                  className="overflow-hidden rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div className="overflow-hidden rounded-xl border border-[#CBD5E1]/75 dark:border-slate-700">
                    <iframe
                      title={`AIOM ${activeOffice.country} Map`}
                      src={activeOffice.mapEmbedUrl}
                      className="h-[260px] w-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="mt-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                    <h3 className="font-display text-[18px] font-bold text-[#0F172A] dark:text-white">
                      AIOM {activeOffice.country} · {activeOffice.city}
                    </h3>
                    <div
                      className="mt-0.5 text-[12.5px] font-bold"
                      style={{ color: activeOffice.accent }}
                    >
                      {activeOffice.role}
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#334155] dark:text-slate-200">
                      {activeOffice.address}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E9F5] pt-3 dark:border-slate-800">
                      <span className="text-[12px] font-semibold text-[#475569] dark:text-slate-300">
                        {activeOffice.hours}
                      </span>
                      <a
                        href={activeOffice.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-[12.5px] font-semibold text-white"
                      >
                        <LocationOnOutlinedIcon
                          sx={{ fontSize: 15 }}
                          aria-hidden="true"
                        />
                        <span>Get Directions</span>
                        <HoverArrow size={14} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
