import { useState } from "react";
import { coreCapabilitiesData } from "./data";

export default function CoreCapabilitiesMobile() {
  const [activeTab, setActiveTab] = useState<"operations" | "intelligence">(
    "operations"
  );

  return (
    <section
      id="clinicpro-capabilities"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {coreCapabilitiesData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[25px] font-extrabold leading-[1.15] text-[#0F172A] dark:text-white">
          {coreCapabilitiesData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {coreCapabilitiesData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 flex gap-2">
          {([
            { id: "operations", label: "Operations" },
            { id: "intelligence", label: "Intelligence" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full border px-3.5 py-1.5 text-[12px] font-bold ${
                activeTab === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {activeTab === "operations" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {coreCapabilitiesData.clinicalOperations.modules.map((m) => (
                  <span
                    key={m}
                    className="rounded-lg border border-[#E1E9F5] bg-[#F7FAFE] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <div className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-display text-[13.5px] font-extrabold text-[#16A34A]">
                  {coreCapabilitiesData.inventoryManagement.title}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {coreCapabilitiesData.inventoryManagement.modules.map((m) => (
                    <span
                      key={m}
                      className="rounded-md bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#0F172A] dark:bg-slate-800 dark:text-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {coreCapabilitiesData.intelligencePillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="font-display text-[14px] font-extrabold text-[#0F172A] dark:text-white">
                    {p.title}
                  </div>
                  <div className="mt-1.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {p.items.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
