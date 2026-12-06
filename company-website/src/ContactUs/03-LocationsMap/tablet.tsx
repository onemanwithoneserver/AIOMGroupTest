import { useState } from "react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { contactOffices, locationsMapHeader } from "./data";

export default function LocationsMapTablet() {
  const [selectedId, setSelectedId] = useState(contactOffices[0].id);
  const activeOffice =
    contactOffices.find((o) => o.id === selectedId) ?? contactOffices[0];

  return (
    <section
      id="locations-map"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto max-w-[960px] px-7">
        <ScrollReveal className="mb-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <PublicOutlinedIcon
              sx={{ fontSize: 16, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{locationsMapHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {locationsMapHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {locationsMapHeader.headlineAccent}
            </span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
            {locationsMapHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-4">
          {contactOffices.map((office) => {
            const isSelected = office.id === activeOffice.id;
            return (
              <article
                key={office.id}
                onClick={() => setSelectedId(office.id)}
                className={`liquid-glass flex cursor-pointer flex-col rounded-[8px] p-5 text-left transition-all ${
                  isSelected ? "ring-2 ring-[#1D4ED8]/45 dark:ring-sky-400/55" : ""
                }`}
                style={{
                  borderTopWidth: "3px",
                  borderTopColor: office.accent,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="office-code-badge grid h-9 w-9 place-items-center rounded-[8px] font-display text-[13px] font-black text-white"
                    style={{ backgroundColor: office.accent }}
                  >
                    {office.code}
                  </span>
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

                <h3 className="mt-3.5 font-display text-[19px] font-bold text-[#0F172A] dark:text-white">
                  {office.country}
                </h3>
                <div
                  className="office-role mt-0.5 text-[12.5px] font-bold"
                  style={{ color: office.accent }}
                >
                  {office.role}
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
                  {office.address}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                  {office.phone ? (
                    <a
                      href={`tel:${office.phone.replace(/\s+/g, "")}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[13px] font-bold text-[#1D4ED8] dark:text-sky-400"
                    >
                      {office.phone}
                    </a>
                  ) : (
                    <span className="text-[12px] font-semibold text-[#64748B] dark:text-slate-400">
                      {office.city}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(office.id);
                    }}
                    aria-label={`Select ${office.country} on detailed map`}
                    aria-pressed={isSelected}
                    className="location-map-button inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-bold transition-all"
                    style={
                      isSelected
                        ? {
                            backgroundColor: office.accent,
                            borderColor: office.accent,
                            color: "#ffffff",
                          }
                        : {
                            backgroundColor: "rgba(255, 255, 255, 0.9)",
                            borderColor: "rgba(203, 213, 225, 0.85)",
                            color: "#0F172A",
                          }
                    }
                  >
                    <LocationOnOutlinedIcon
                      sx={{
                        fontSize: 14,
                        color: isSelected ? "#ffffff" : office.accent,
                      }}
                      aria-hidden="true"
                    />
                    <span>Map</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="liquid-glass mt-6 overflow-hidden rounded-[8px] p-3.5">
          <div className="overflow-hidden rounded-[8px] border border-[#CBD5E1]/75 dark:border-slate-700">
            <iframe
              key={activeOffice.id}
              title={`AIOM ${activeOffice.country} Map`}
              src={activeOffice.mapEmbedUrl}
              className="h-[300px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-2 flex items-center justify-between px-1 text-[12px]">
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

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-[#CBD5E1]/70 bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <div className="max-w-[560px]">
              <h3 className="font-display text-[18px] font-bold text-[#0F172A] dark:text-white">
                AIOM {activeOffice.country} — {activeOffice.role}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#334155] dark:text-slate-200">
                {activeOffice.address}
              </p>
              <div className="mt-2 flex flex-wrap gap-4 text-[12.5px] font-semibold text-[#475569] dark:text-slate-300">
                <span>{activeOffice.hours}</span>
                {activeOffice.phone && (
                  <a
                    href={`tel:${activeOffice.phone.replace(/\s+/g, "")}`}
                    className="text-[#1D4ED8] dark:text-sky-400"
                  >
                    {activeOffice.phone}
                  </a>
                )}
              </div>
            </div>

            <a
              href={activeOffice.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-[13px] font-semibold text-white"
            >
              <LocationOnOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
              <span>Get Directions</span>
              <HoverArrow size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
