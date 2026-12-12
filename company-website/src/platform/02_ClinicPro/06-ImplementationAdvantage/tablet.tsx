import { useState } from "react";
import { ClinicProIcon } from "../shared";
import { implementationAdvantageData } from "./data";

export default function ImplementationAdvantageTablet() {
  const [activeTab, setActiveTab] = useState<"phases" | "advantage">("phases");

  return (
    <section
      id="clinicpro-rollout"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {implementationAdvantageData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {implementationAdvantageData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {implementationAdvantageData.titleAccent}
          </span>
        </h2>

        <div className="mt-5 flex gap-2">
          {([
            { id: "phases", label: "5-Phase Rollout" },
            { id: "advantage", label: "Why AIOM Group" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-bold ${
                activeTab === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-7">
          {activeTab === "phases" ? (
            <div className="grid grid-cols-3 gap-4">
              {implementationAdvantageData.phases.map((p) => (
                <div
                  key={p.num}
                  className="rounded-xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: p.accent }}
                    >
                      <ClinicProIcon name={p.icon} size={18} />
                    </span>
                    <span
                      className="font-display text-[18px] font-black"
                      style={{ color: p.accent }}
                    >
                      {p.num}
                    </span>
                  </div>
                  <div className="mt-3 font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
                    {p.title}
                  </div>
                  <p className="mt-1 text-[12px] text-[#475569] dark:text-slate-300">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {implementationAdvantageData.advantages.map((adv) => (
                <div
                  key={adv.title}
                  className="rounded-xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: adv.accent }}
                    >
                      <ClinicProIcon name={adv.icon} size={18} />
                    </span>
                    <div className="font-display text-[15.5px] font-extrabold text-[#0F172A] dark:text-white">
                      {adv.title}
                    </div>
                  </div>
                  <p className="mt-2 text-[12.5px] text-[#475569] dark:text-slate-300">
                    {adv.detail}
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
