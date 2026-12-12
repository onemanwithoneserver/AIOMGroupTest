import { useState } from "react";
import { ClinicProIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

export default function CoreCapabilitiesTablet() {
  const [activeTab, setActiveTab] = useState<"operations" | "intelligence">(
    "operations"
  );

  return (
    <section
      id="clinicpro-capabilities"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {coreCapabilitiesData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {coreCapabilitiesData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {coreCapabilitiesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5 flex gap-2">
          {([
            { id: "operations", label: "Operations & Inventory" },
            { id: "intelligence", label: "Intelligence & Admin" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-bold ${
                activeTab === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-7">
          {activeTab === "operations" ? (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1D4ED8] text-white">
                    <ClinicProIcon name="document" size={18} />
                  </span>
                  <div className="font-display text-[16px] font-extrabold text-[#0F172A] dark:text-white">
                    {coreCapabilitiesData.clinicalOperations.title}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {coreCapabilitiesData.clinicalOperations.modules.map((m) => (
                    <span
                      key={m}
                      className="rounded-lg border border-[#DCE7F6] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#16A34A] text-white">
                    <ClinicProIcon name="inventory" size={18} />
                  </span>
                  <div className="font-display text-[16px] font-extrabold text-[#0F172A] dark:text-white">
                    {coreCapabilitiesData.inventoryManagement.title}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {coreCapabilitiesData.inventoryManagement.modules.map((m) => (
                    <span
                      key={m}
                      className="rounded-lg border border-[#DCE7F6] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {coreCapabilitiesData.intelligencePillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span
                    className="grid h-9 w-9 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: p.accent }}
                  >
                    <ClinicProIcon name={p.icon} size={18} />
                  </span>
                  <div className="mt-3 font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
                    {p.title}
                  </div>
                  <ul className="mt-3 space-y-1.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {p.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
