import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { contactOffices, locationsMapHeader } from "./data";

export default function LocationsMapDesktop() {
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
      className="relative overflow-hidden bg-white py-8 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <ScrollReveal className="max-w-[760px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.11em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
              <PublicOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              <span>{locationsMapHeader.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {locationsMapHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {locationsMapHeader.headlineAccent}
              </span>
            </h2>
          </ScrollReveal>

          <AnimatePresence>
            {isExpanded && (
              <motion.button
                type="button"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedId(null)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-[13px] font-bold text-[#0F172A] shadow-2xs transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <GridViewOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
                <span>All Offices View</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <LayoutGroup id="locations-desktop-group">
          <div
            className={`mt-9 grid items-start gap-6 ${
              isExpanded ? "grid-cols-[340px_minmax(0,1fr)]" : "grid-cols-1"
            }`}
          >
            <motion.div
              layout
              transition={layoutTransition}
              role={isExpanded ? "tablist" : undefined}
              aria-orientation={isExpanded ? "vertical" : undefined}
              className={
                isExpanded
                  ? "flex flex-col gap-3"
                  : "grid grid-cols-4 gap-5"
              }
            >
              {contactOffices.map((office) => {
                const isSelected = activeOffice?.id === office.id;

                return (
                  <motion.article
                    key={office.id}
                    layout
                    transition={layoutTransition}
                    whileHover={
                      reducedMotion
                        ? undefined
                        : isExpanded
                          ? { x: 4 }
                          : { y: -4 }
                    }
                    onClick={() => setSelectedId(office.id)}
                    role={isExpanded ? "tab" : "button"}
                    tabIndex={0}
                    aria-selected={isExpanded ? isSelected : undefined}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(office.id);
                      }
                    }}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white transition-shadow dark:bg-slate-900/80 ${
                      isExpanded ? "p-4" : "h-full p-6"
                    } ${
                      isSelected
                        ? "border-transparent shadow-[0_14px_32px_-12px_rgba(15,23,42,0.18)] ring-2"
                        : "border-[#E1E9F5] hover:border-[#CBD5E1] hover:shadow-md dark:border-slate-800 dark:hover:border-slate-700"
                    }`}
                    style={
                      isSelected
                        ? ({
                            borderLeftWidth: isExpanded ? "4px" : undefined,
                            borderLeftColor: isExpanded ? office.accent : undefined,
                            borderTopWidth: isExpanded ? undefined : "3px",
                            borderTopColor: isExpanded ? undefined : office.accent,
                            "--tw-ring-color": `${office.accent}55`,
                          } as React.CSSProperties)
                        : {
                            borderTopWidth: isExpanded ? "1px" : "3px",
                            borderTopColor: isExpanded ? undefined : office.accent,
                          }
                    }
                  >
                    <motion.div
                      layout="position"
                      className="flex items-center justify-between gap-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`grid shrink-0 place-items-center rounded-lg font-display font-black text-white shadow-xs transition-all ${
                            isExpanded
                              ? "h-9 w-9 text-[12.5px]"
                              : "h-10 w-10 text-[14px]"
                          }`}
                          style={{ backgroundColor: office.accent }}
                        >
                          {office.code}
                        </span>

                        {isExpanded && (
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                              {office.country}
                            </h3>
                            <div
                              className="truncate text-[12px] font-semibold"
                              style={{ color: office.accent }}
                            >
                              {office.city} · {office.status}
                            </div>
                          </div>
                        )}
                      </div>

                      {isExpanded ? (
                        <ChevronRightIcon
                          sx={{
                            fontSize: 20,
                            color: isSelected ? office.accent : "#94A3B8",
                          }}
                          className={`shrink-0 transition-transform ${
                            isSelected
                              ? "translate-x-0.5"
                              : "group-hover:translate-x-0.5"
                          }`}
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
                    </motion.div>

                    {!isExpanded && (
                      <motion.div
                        layout="position"
                        initial={false}
                        animate={{ opacity: 1 }}
                        className="flex flex-1 flex-col"
                      >
                        <h3 className="mt-4 font-display text-[20px] font-bold text-[#0F172A] dark:text-white">
                          {office.country}
                        </h3>
                        <div
                          className="mt-0.5 text-[12.5px] font-bold"
                          style={{ color: office.accent }}
                        >
                          {office.role}
                        </div>

                        <p className="mt-3 text-[13.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
                          {office.address}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                          {office.phone ? (
                            <a
                              href={`tel:${office.phone.replace(/\s+/g, "")}`}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1D4ED8] hover:underline dark:text-sky-400"
                            >
                              <span>{office.phone}</span>
                            </a>
                          ) : (
                            <span className="text-[12px] font-semibold text-[#64748B] dark:text-slate-400">
                              {office.city}
                            </span>
                          )}

                          <span
                            className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1]/85 bg-[#F7FAFE] px-3 py-1 text-[11.5px] font-bold text-[#0F172A] transition-colors group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                          >
                            <LocationOnOutlinedIcon
                              sx={{ fontSize: 14 }}
                              aria-hidden="true"
                            />
                            <span>Explore</span>
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {isExpanded && (
                      <div className="mt-2.5 truncate pl-12 text-[12px] text-[#64748B] dark:text-slate-400">
                        {office.role}
                      </div>
                    )}
                  </motion.article>
                );
              })}
            </motion.div>

            <AnimatePresence mode="wait">
              {activeOffice && (
                <motion.div
                  key={activeOffice.id}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: 24, scale: 0.99 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: 14, scale: 0.99 }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  role="tabpanel"
                  className="overflow-hidden rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-5 shadow-[0_22px_52px_-20px_rgba(15,23,42,0.16)] dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div className="grid grid-cols-12 items-stretch gap-5">
                    <div className="col-span-7 flex flex-col gap-2.5">
                      <div className="overflow-hidden rounded-xl border border-[#CBD5E1]/75 bg-white dark:border-slate-700">
                        <iframe
                          title={`AIOM ${activeOffice.country} - ${activeOffice.city} Map`}
                          src={activeOffice.mapEmbedUrl}
                          className="h-[340px] w-full border-0"
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>
                      <div className="flex items-center justify-between px-1 text-[12px]">
                        <span className="text-[#64748B] dark:text-slate-400">
                          Showing {activeOffice.country} ({activeOffice.city})
                        </span>
                        <a
                          href={activeOffice.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1D4ED8] underline-offset-4 hover:underline dark:text-sky-400"
                        >
                          Open in Google Maps ↗
                        </a>
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#E1E9F5] bg-white p-6 dark:border-slate-700/70 dark:bg-slate-900">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em]"
                            style={{
                              backgroundColor: `${activeOffice.accent}14`,
                              color: activeOffice.accent,
                            }}
                          >
                            <LocationOnOutlinedIcon
                              sx={{ fontSize: 14 }}
                              aria-hidden="true"
                            />
                            <span>{activeOffice.code} Hub</span>
                          </span>

                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              activeOffice.isExpanding
                                ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                            }`}
                          >
                            {activeOffice.status}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-[22px] font-bold leading-snug text-[#0F172A] dark:text-white">
                          AIOM {activeOffice.country}
                        </h3>
                        <div
                          className="mt-0.5 text-[13px] font-bold"
                          style={{ color: activeOffice.accent }}
                        >
                          {activeOffice.city} · {activeOffice.role}
                        </div>

                        <p className="mt-3 text-[13.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
                          {activeOffice.address}
                        </p>

                        <div className="mt-4 space-y-2.5 border-t border-[#E1E9F5] pt-4 text-[12.5px] dark:border-slate-800">
                          <div className="flex items-start gap-2">
                            <ScheduleOutlinedIcon
                              sx={{ fontSize: 15, color: activeOffice.accent }}
                              className="mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-semibold text-[#0F172A] dark:text-slate-100">
                              {activeOffice.hours}
                            </span>
                          </div>
                          <div className="text-[#475569] dark:text-slate-300">
                            <span className="font-bold text-[#0F172A] dark:text-white">
                              Focus:{" "}
                            </span>
                            {activeOffice.focus}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E9F5] pt-4 dark:border-slate-800">
                        <div className="text-[13px] font-bold text-[#1D4ED8] dark:text-sky-400">
                          {activeOffice.phone ? (
                            <a
                              href={`tel:${activeOffice.phone.replace(/\s+/g, "")}`}
                              className="hover:underline"
                            >
                              {activeOffice.phone}
                            </a>
                          ) : (
                            <a
                              href={`mailto:${activeOffice.email}`}
                              className="hover:underline"
                            >
                              {activeOffice.email}
                            </a>
                          )}
                        </div>

                        <a
                          href={activeOffice.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-[12.5px] font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                        >
                          <span>Get Directions</span>
                          <HoverArrow size={14} />
                        </a>
                      </div>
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
