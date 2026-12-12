import { useState } from "react";
import { MedisysIcon } from "../shared";
import {
  goLiveData,
  governanceData,
  managementViewData,
} from "./data";

export default function IntelligenceGovernanceTablet() {
  const [activeTab, setActiveTab] = useState<"analytics" | "governance" | "golive">(
    "analytics"
  );

  return (
    <section
      id="medisys-governance"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          INTELLIGENCE · GOVERNANCE · DELIVERY
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          Visibility, Control &{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">Phased Go-Live</span>
        </h2>

        <div className="mt-5 flex flex-wrap gap-2">
          {([
            { id: "analytics", label: "Daily Management View" },
            { id: "governance", label: "Security & Integration" },
            { id: "golive", label: "Phased Go-Live" },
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
          {activeTab === "analytics" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3.5">
                {managementViewData.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="font-display text-[20px] font-extrabold text-[#0F172A] dark:text-white">
                      {kpi.value}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[#64748B] dark:text-slate-400">
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                  Revenue by department, MTD (RM lakh)
                </div>
                <div className="mt-3 space-y-2">
                  {managementViewData.departmentRevenue.map((item) => (
                    <div
                      key={item.dept}
                      className="grid grid-cols-[86px_1fr_36px] items-center gap-2"
                    >
                      <span className="truncate text-right text-[11.5px] font-semibold text-[#334155] dark:text-slate-300">
                        {item.dept}
                      </span>
                      <div className="h-3.5 overflow-hidden rounded-r bg-[#EEF3FD] dark:bg-slate-800">
                        <div
                          className="h-full rounded-r bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
                          style={{ width: `${(item.value / 50) * 100}%` }}
                        />
                      </div>
                      <span className="text-[11.5px] font-bold text-[#0F766E]">
                        {item.value.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "governance" && (
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl border border-[#E1E9F5] border-t-4 border-t-[#1D4ED8] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-display text-[17px] font-extrabold text-[#0F172A] dark:text-white">
                  {governanceData.coreControlsTitle}
                </div>
                <div className="mt-4 space-y-3">
                  {governanceData.coreControls.map((item) => (
                    <div key={item.title} className="border-t border-[#E1E9F5] pt-2.5 dark:border-slate-800">
                      <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </div>
                      <p className="text-[12px] text-[#475569] dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#E1E9F5] border-t-4 border-t-[#0F766E] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-display text-[17px] font-extrabold text-[#0F172A] dark:text-white">
                  {governanceData.integrationsTitle}
                </div>
                <div className="mt-4 space-y-3">
                  {governanceData.integrations.map((item) => (
                    <div key={item.title} className="border-t border-[#E1E9F5] pt-2.5 dark:border-slate-800">
                      <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </div>
                      <p className="text-[12px] text-[#475569] dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "golive" && (
            <div className="space-y-2.5">
              {goLiveData.rows.map((row) => (
                <div
                  key={row.num}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E1E9F5] bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#EEF3FD] text-[11px] font-extrabold text-[#1D4ED8]">
                      {row.num}
                    </span>
                    <span className="text-[13px] font-semibold text-[#0F172A] dark:text-white">
                      {row.label}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-3 py-1 text-[11px] font-bold text-white">
                    <MedisysIcon name="rocket" size={13} />
                    {goLiveData.phases[Math.min(Math.floor(row.startCol), 5)].label}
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
