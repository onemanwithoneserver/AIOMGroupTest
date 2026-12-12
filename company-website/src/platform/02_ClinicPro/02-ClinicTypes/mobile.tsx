import { useState } from "react";
import { ClinicProIcon } from "../shared";
import { clinicTypesData } from "./data";

export default function ClinicTypesMobile() {
  const [activeId, setActiveId] = useState<"gp" | "dental" | "wellness">("gp");
  const active =
    clinicTypesData.specialties.find((s) => s.id === activeId) ??
    clinicTypesData.specialties[0];

  return (
    <section
      id="clinicpro-types"
      className="relative scroll-mt-[72px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {clinicTypesData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[26px] font-extrabold leading-[1.14] text-[#0F172A] dark:text-white">
          {clinicTypesData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {clinicTypesData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 flex gap-1.5">
          {clinicTypesData.specialties.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`rounded-full border px-3.5 py-1.5 text-[12px] font-bold ${
                activeId === s.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
              style={{ backgroundColor: active.accent }}
            >
              <ClinicProIcon name={active.icon} size={18} />
            </span>
            <div>
              <div className="font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
                {active.name}
              </div>
              <div className="text-[11.5px] font-semibold text-[#0F766E]">
                {active.tagline}
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-[12.5px] text-[#475569] dark:text-slate-300">
            {active.summary}
          </p>
          <ul className="mt-3 space-y-1.5 border-t border-[#E1E9F5] pt-3 text-[12px] text-[#334155] dark:border-slate-800 dark:text-slate-200">
            {active.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
