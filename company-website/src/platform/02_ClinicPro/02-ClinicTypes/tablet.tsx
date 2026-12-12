import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import { ClinicProIcon } from "../shared";
import { clinicTypesData } from "./data";

export default function ClinicTypesTablet() {
  const [viewMode, setViewMode] = useState<"specialties" | "challenges">(
    "specialties"
  );

  return (
    <section
      id="clinicpro-types"
      className="relative scroll-mt-[72px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {clinicTypesData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {clinicTypesData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {clinicTypesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5 flex gap-2">
          {([
            { id: "specialties", label: "GP, Dental & Wellness" },
            { id: "challenges", label: "Why Clinics Switch" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-bold ${
                viewMode === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-7">
          {viewMode === "specialties" ? (
            <div className="grid grid-cols-3 gap-4">
              {clinicTypesData.specialties.map((spec) => (
                <div
                  key={spec.id}
                  className="rounded-2xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  style={{ borderTopWidth: "3px", borderTopColor: spec.accent }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: spec.accent }}
                    >
                      <ClinicProIcon name={spec.icon} size={18} />
                    </span>
                    <div className="font-display text-[15.5px] font-extrabold text-[#0F172A] dark:text-white">
                      {spec.name}
                    </div>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {spec.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-[12px] text-[#334155] dark:text-slate-300"
                      >
                        <span
                          className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-white"
                          style={{ backgroundColor: spec.accent }}
                        >
                          <CheckIcon sx={{ fontSize: 10 }} aria-hidden="true" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {clinicTypesData.challenges.map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-lg text-white"
                      style={{ backgroundColor: c.accent }}
                    >
                      <ClinicProIcon name={c.icon} size={16} />
                    </span>
                    <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                      {c.title}
                    </div>
                  </div>
                  <p className="mt-2 text-[12.5px] text-[#475569] dark:text-slate-300">
                    {c.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
