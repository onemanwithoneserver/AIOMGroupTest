import { useState } from "react";
import { assetUrl } from "../../../components/data/siteData";
import { MedisysIcon } from "../shared";
import { patientJourneyData, type CarePathway } from "./data";

export default function PatientJourneyTablet() {
  const [selectedPathway, setSelectedPathway] = useState<CarePathway["id"] | "all">(
    "all"
  );
  const activePathway = patientJourneyData.pathways.find(
    (p) => p.id === selectedPathway
  );

  return (
    <section
      id="medisys-journey"
      className="relative scroll-mt-[72px] border-y border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {patientJourneyData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] dark:text-white">
          Captured Once,{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">Used Everywhere</span>
        </h2>
        <p className="mt-2 text-[14.5px] text-[#475569] dark:text-slate-300">
          {patientJourneyData.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {([
            { id: "all", label: "All 8 Stages" },
            { id: "opd", label: "OPD Pathway" },
            { id: "ipd", label: "IPD Pathway" },
            { id: "emergency", label: "Emergency Pathway" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedPathway(tab.id)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                selectedPathway === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-4 gap-4">
          {patientJourneyData.steps.map((step, idx) => {
            const included =
              !activePathway || activePathway.activeSteps.includes(step.num);
            const accent = idx < 4 ? "#1D4ED8" : "#0F766E";
            return (
              <div
                key={step.num}
                className={`flex flex-col items-center rounded-2xl border border-[#E1E9F5] bg-white p-4 text-center transition-opacity dark:border-slate-800 dark:bg-slate-900 ${
                  included ? "opacity-100" : "opacity-30"
                }`}
              >
                <div className="relative pt-2 pb-3">
                  <span
                    className="absolute top-0 left-1/2 z-20 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full text-[10px] font-extrabold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {step.num}
                  </span>
                  <div className="h-[74px] w-[74px] overflow-hidden rounded-full border-2 border-[#DCE7F6] p-0.5">
                    <img
                      src={assetUrl(step.image)}
                      alt={step.title}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                  {step.title}
                </div>
              </div>
            );
          })}
        </div>

        {activePathway && (
          <div className="mt-5 rounded-xl border border-[#E1E9F5] bg-white p-4 text-[13.5px] text-[#334155] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <strong className="text-[#1D4ED8] dark:text-sky-300">
              {activePathway.title}:
            </strong>{" "}
            {activePathway.flow}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <span className="mr-2 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F766E] dark:text-teal-300">
            Shared Record:
          </span>
          {patientJourneyData.sharedItems.map((item, idx) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F7FAFE] py-1 pr-2.5 pl-1.5 text-[11.5px] font-semibold text-[#0F172A] dark:bg-slate-800 dark:text-slate-200"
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
