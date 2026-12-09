import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { contactOffices, locationsMapHeader } from "./data";

export default function LocationsMapMobile() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeOffice =
    selectedId !== null
      ? contactOffices.find((o) => o.id === selectedId) ?? null
      : null;

  return (
    <section
      id="locations-map"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-12 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
            <PublicOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
            <span>{locationsMapHeader.badge}</span>
          </div>

          {activeOffice && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-[11.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <GridViewOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
              <span>All</span>
            </button>
          )}
        </div>

        <h2 className="mt-3.5 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {locationsMapHeader.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {locationsMapHeader.headlineAccent}
          </span>
        </h2>

        {!activeOffice ? (
          <div className="mt-5 space-y-3.5">
            {contactOffices.map((office) => (
              <article
                key={office.id}
                onClick={() => setSelectedId(office.id)}
                className="cursor-pointer rounded-xl border border-[#E1E9F5] bg-white p-5 transition-all dark:border-slate-800 dark:bg-slate-900/80"
                style={{ borderTopWidth: "3px", borderTopColor: office.accent }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-lg font-display text-[13px] font-black text-white"
                    style={{ backgroundColor: office.accent }}
                  >
                    {office.code}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                      office.isExpanding
                        ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                        : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                    }`}
                  >
                    {office.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[18px] font-bold text-[#0F172A] dark:text-white">
                  {office.country}
                </h3>
                <div
                  className="mt-0.5 text-[12px] font-bold"
                  style={{ color: office.accent }}
                >
                  {office.role}
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
                  {office.address}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <div className="flex flex-col gap-2">
              {contactOffices.map((office) => {
                const isSelected = office.id === activeOffice.id;
                return (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setSelectedId(office.id)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      isSelected
                        ? "border-transparent bg-white shadow-sm ring-2 dark:bg-slate-900"
                        : "border-[#E1E9F5] bg-[#F7FAFE] dark:border-slate-800 dark:bg-slate-900/60"
                    }`}
                    style={
                      isSelected
                        ? ({
                            borderLeftWidth: "4px",
                            borderLeftColor: office.accent,
                            "--tw-ring-color": `${office.accent}45`,
                          } as React.CSSProperties)
                        : undefined
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="grid h-7 w-7 place-items-center rounded-md font-display text-[11px] font-black text-white"
                        style={{ backgroundColor: office.accent }}
                      >
                        {office.code}
                      </span>
                      <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                        {office.country}
                      </span>
                    </span>
                    <span className="text-[11.5px] font-semibold text-[#64748B] dark:text-slate-400">
                      {office.city}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeOffice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 overflow-hidden rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="overflow-hidden rounded-lg border border-[#CBD5E1]/75 dark:border-slate-700">
                  <iframe
                    title={`AIOM ${activeOffice.country} Map`}
                    src={activeOffice.mapEmbedUrl}
                    className="h-[220px] w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="mt-3 rounded-lg border border-[#E1E9F5] bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                  <div className="flex items-center gap-2">
                    <LocationOnOutlinedIcon
                      sx={{ fontSize: 17, color: activeOffice.accent }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[16.5px] font-bold text-[#0F172A] dark:text-white">
                      {activeOffice.country} · {activeOffice.city}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#334155] dark:text-slate-200">
                    {activeOffice.address}
                  </p>
                  <div className="mt-2 text-[12px] text-[#475569] dark:text-slate-300">
                    {activeOffice.hours}
                  </div>
                  <a
                    href={activeOffice.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3.5 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-[13px] font-semibold text-white"
                  >
                    <span>Open in Google Maps</span>
                    <HoverArrow size={15} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
