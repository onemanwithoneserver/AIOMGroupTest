import { useState } from "react";
import { MedisysIcon } from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyMobile() {
  const [selectedPathway, setSelectedPathway] = useState<CarePathway["id"] | "all">(
    "all"
  );
  const activePathway = patientJourneyData.pathways.find(
    (p) => p.id === selectedPathway
  );

  return (
    <section
      id="medisys-journey"
      className="relative scroll-mt-[72px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {patientJourneyData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[26px] font-extrabold leading-[1.14] text-[#0F172A] dark:text-white">
          Captured Once,{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">Used Everywhere</span>
        </h2>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {([
            { id: "all", label: "All" },
            { id: "opd", label: "OPD" },
            { id: "ipd", label: "IPD" },
            { id: "emergency", label: "Emergency" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedPathway(tab.id)}
              className={`rounded-full border px-3.5 py-1 text-[12px] font-bold ${
                selectedPathway === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {patientJourneyData.steps.map((step, idx) => {
            const included =
              !activePathway || activePathway.activeSteps.includes(step.num);
            const accent = idx < 4 ? "#1D4ED8" : "#0F766E";
            return (
              <div
                key={step.num}
                className={`flex items-center gap-2.5 rounded-xl border border-[#E1E9F5] bg-white p-3 transition-opacity dark:border-slate-800 dark:bg-slate-900 ${
                  included ? "opacity-100" : "opacity-30"
                }`}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: accent }}
                >
                  {step.num}
                </span>
                <span className="font-display text-[12.5px] font-bold leading-tight text-[#0F172A] dark:text-white">
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {activePathway && (
          <div className="mt-4 rounded-xl border border-[#E1E9F5] bg-white p-3.5 text-[12.5px] leading-[1.55] text-[#334155] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <strong className="text-[#1D4ED8] dark:text-sky-300">
              {activePathway.title}:
            </strong>{" "}
            {activePathway.flow}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {patientJourneyData.sharedItems.map((item, idx) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E1E9F5] bg-white py-1 pr-2.5 pl-1 text-[11px] font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <span
                className={`grid h-5 w-5 place-items-center rounded-md text-white ${
                  idx % 2 === 0 ? "bg-[#1D4ED8]" : "bg-[#0F766E]"
                }`}
              >
                <MedisysIcon name={item.icon} size={12} />
              </span>
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
