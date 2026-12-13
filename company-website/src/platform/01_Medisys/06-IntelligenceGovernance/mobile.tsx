import { useState } from "react";
import {
  goLiveData,
  governanceData,
  managementViewData,
} from "./data";

export default function IntelligenceGovernanceMobile() {
  const [activeTab, setActiveTab] = useState<"analytics" | "governance" | "golive">(
    "analytics"
  );

  return (
    <section
      id="medisys-governance"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          INTELLIGENCE · GOVERNANCE
        </div>
        <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.15] text-[#0F172A] dark:text-white">
          Visibility, Control &{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">Phased Go-Live</span>
        </h2>
        <p className="mt-3 text-[14px] leading-relaxed text-[#475569] dark:text-slate-300">
          Bring operational insights, security and implementation into focus.
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Analytics and governance views">
          {([
            { id: "analytics", label: "Analytics" },
            { id: "governance", label: "Security" },
            { id: "golive", label: "Go-Live" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition-colors ${
                activeTab === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {activeTab === "analytics" && (
            <div className="grid grid-cols-2 gap-2.5">
              {managementViewData.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="font-display text-[19px] font-bold text-[#0F172A] dark:text-white">
                    {kpi.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-slate-400">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "governance" && (
            <div className="space-y-3">
              {[...governanceData.coreControls, ...governanceData.integrations].map(
                (item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                )
              )}
            </div>
          )}

          {activeTab === "golive" && (
            <div className="space-y-2">
              {goLiveData.rows.map((row) => (
                <div
                  key={row.num}
                  className="flex items-center gap-3 rounded-xl border border-[#E1E9F5] bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#EEF3FD] text-[11px] font-bold text-[#1D4ED8]">
                    {row.num}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#0F172A] dark:text-white">
                    {row.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
