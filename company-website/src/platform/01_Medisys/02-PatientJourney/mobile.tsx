import { useState } from "react";
import { MedisysIcon } from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyMobile() {
  const [selectedPathway, setSelectedPathway] = useState<CarePathway["id"]>(
    "opd"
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
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#476B70] dark:text-teal-200">
          {patientJourneyData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[26px] font-bold leading-[1.14] text-[#0F172A] dark:text-white">
          Captured Once,{" "}
          <span className="text-[#496C75] dark:text-teal-200">Used Everywhere</span>
        </h2>
        <p className="mt-3 text-[14px] leading-relaxed text-[#475569] dark:text-slate-300">
          Follow the connected record across every stage of care.
        </p>

        <div className="medisys-pathway-options mt-5" role="group" aria-label="Care pathways">
          {patientJourneyData.pathways.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={selectedPathway === tab.id}
              onClick={() => setSelectedPathway(tab.id)}
              className="medisys-pathway-tab"
            >
              {tab.title.replace(" Pathway", "")}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          {patientJourneyData.steps.map((step) => {
            const included = activePathway?.activeSteps.includes(step.num) ?? false;
            return (
              <div
                key={step.num}
                data-included={included}
                className="medisys-journey-card flex min-h-[130px] flex-col items-start rounded-2xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="medisys-stage-badge grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white">
                    <MedisysIcon name={step.icon} size={18} />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#475569] dark:text-slate-300">
                    {String(step.num).padStart(2, "0")}
                  </span>
                </div>
                <span className="medisys-stage-title mt-3 font-display text-[13px] font-bold leading-tight text-[#0F172A] dark:text-white">
                  {step.title}
                </span>
                {!included && <span className="sr-only">Not included in this pathway</span>}
                <span className="mt-1 text-[11px] leading-snug text-[#475569] dark:text-slate-300">
                  {step.detail}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[12px] text-[#526679] dark:text-slate-300">
          Crossed-out stages are not included in the selected pathway.
        </p>

        {activePathway && (
          <div className="mt-4 rounded-xl border border-[#E1E9F5] bg-white p-3.5 text-[12.5px] leading-[1.55] text-[#334155] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <strong className="text-[#315F61] dark:text-teal-200">
              {activePathway.title}:
            </strong>{" "}
            {activePathway.flow}
          </div>
        )}

        <div className="mt-6 text-[11px] font-bold uppercase tracking-[0.12em] text-[#476B70] dark:text-teal-200">
          Shared across every step
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {patientJourneyData.sharedItems.map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E1E9F5] bg-white py-1 pr-2.5 pl-1 text-[11px] font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <span className="medisys-stage-badge grid h-5 w-5 place-items-center rounded-md text-white">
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
