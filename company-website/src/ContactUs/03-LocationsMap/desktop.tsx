import { useState } from "react";
import { motion } from "motion/react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { contactOffices, locationsMapHeader } from "./data";

export default function LocationsMapDesktop() {
  const [selectedId, setSelectedId] = useState(contactOffices[0].id);
  const activeOffice =
    contactOffices.find((o) => o.id === selectedId) ?? contactOffices[0];

  return (
    <section
      id="locations-map"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="max-w-[760px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{locationsMapHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {locationsMapHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {locationsMapHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
            {locationsMapHeader.subtitle}
          </p>
        </ScrollReveal>

        {/* 4 Global Locations Grid with Map Location Icons */}
        <div className="mt-9 grid grid-cols-4 gap-5">
          {contactOffices.map((office, idx) => {
            const isSelected = office.id === activeOffice.id;
            return (
              <ScrollReveal key={office.id} delay={idx * 0.06}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  onClick={() => setSelectedId(office.id)}
                  className={`group liquid-glass flex h-full cursor-pointer flex-col rounded-[10px] p-6 transition-all ${
                    isSelected
                      ? "ring-2 ring-[#1D4ED8]/45 dark:ring-sky-400/55"
                      : "hover:ring-1 hover:ring-[#CBD5E1]"
                  }`}
                  style={{ borderTopWidth: "3px", borderTopColor: office.accent }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-[8px] font-display text-[14px] font-black text-white shadow-sm"
                        style={{ backgroundColor: office.accent }}
                      >
                        {office.code}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(office.id);
                        }}
                        aria-label={`Show ${office.country} on detailed map`}
                        aria-pressed={isSelected}
                        title="Pin on map below"
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border transition-all"
                        style={{
                          backgroundColor: isSelected
                            ? office.accent
                            : `${office.accent}14`,
                          borderColor: isSelected
                            ? office.accent
                            : `${office.accent}35`,
                          color: isSelected ? "#ffffff" : office.accent,
                        }}
                      >
                        <LocationOnOutlinedIcon
                          sx={{ fontSize: 19 }}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        office.isExpanding
                          ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                          : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {office.status}
                    </span>
                  </div>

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

                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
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

                    <a
                      href={office.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${office.country} location in Google Maps`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1]/80 bg-white/90 px-2.5 py-1 text-[11.5px] font-bold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:text-sky-300"
                    >
                      <LocationOnOutlinedIcon
                        sx={{ fontSize: 14, color: office.accent }}
                        aria-hidden="true"
                      />
                      <span>Map</span>
                    </a>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Detailed Interactive Map & Active Office Info Panel */}
        <ScrollReveal delay={0.14}>
          <div className="liquid-glass mt-7 overflow-hidden rounded-[12px] p-4">
            <div className="grid grid-cols-12 items-stretch gap-5">
              <div className="col-span-7 overflow-hidden rounded-[8px] border border-[#CBD5E1]/75 dark:border-slate-700">
                <iframe
                  key={activeOffice.id}
                  title={`AIOM ${activeOffice.country} - ${activeOffice.city} Map`}
                  src={activeOffice.mapEmbedUrl}
                  className="h-[340px] w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="col-span-5 flex flex-col justify-between rounded-[8px] border border-[#CBD5E1]/70 bg-white/85 p-6 dark:border-slate-700/70 dark:bg-slate-900/70">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em]"
                      style={{
                        backgroundColor: `${activeOffice.accent}14`,
                        color: activeOffice.accent,
                      }}
                    >
                      <LocationOnOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                      <span>Active Map Pin · {activeOffice.code}</span>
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

                  <h3 className="mt-4 font-display text-[22px] font-bold text-[#0F172A] dark:text-white">
                    AIOM {activeOffice.country} — {activeOffice.city}
                  </h3>
                  <div
                    className="mt-0.5 text-[13px] font-bold"
                    style={{ color: activeOffice.accent }}
                  >
                    {activeOffice.role}
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#334155] dark:text-slate-200">
                    {activeOffice.address}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#CBD5E1]/60 pt-4 text-[13px] dark:border-slate-700/70">
                    <div>
                      <span className="font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                        Business Hours:{" "}
                      </span>
                      <span className="font-semibold text-[#0F172A] dark:text-slate-100">
                        {activeOffice.hours}
                      </span>
                    </div>

                    <div>
                      <span className="font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                        Primary Focus:{" "}
                      </span>
                      <span className="font-semibold text-[#0F172A] dark:text-slate-100">
                        {activeOffice.focus}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#CBD5E1]/60 pt-4 dark:border-slate-700/70">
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
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-[13px] font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                  >
                    <LocationOnOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
                    <span>Get Directions</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
