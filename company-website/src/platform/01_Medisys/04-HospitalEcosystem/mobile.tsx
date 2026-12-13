import { useState } from "react";
import { MedisysIcon } from "../shared";
import {
  hospitalHubData,
  pulseNexVisionData,
  type HospitalEcosystemProps,
} from "./data";

export default function HospitalEcosystemMobile({
  onNavigate,
}: HospitalEcosystemProps) {
  const [activeTab, setActiveTab] = useState<"hub" | "suite">("hub");

  return (
    <section
      id="medisys-ecosystem"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          MEDISYS™ ARCHITECTURE
        </div>
        <h2 className="mt-2 font-display text-[26px] font-bold leading-[1.15] text-[#0F172A] dark:text-white">
          One Connected{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            Hospital Platform
          </span>
        </h2>
        <p className="mt-3 text-[14px] leading-relaxed text-[#475569] dark:text-slate-300">
          {hospitalHubData.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Platform architecture views">
          {([
            { id: "hub", label: "10 Modules" },
            { id: "suite", label: "PulseNeX Suite" },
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

        <div className={activeTab === "hub" ? "mt-6 grid grid-cols-2 gap-2.5" : "mt-6 space-y-2.5"}>
          {activeTab === "hub"
            ? [...hospitalHubData.leftModules, ...hospitalHubData.rightModules].map(
                (mod) => (
                  <div
                    key={mod.id}
                    className="flex min-w-0 flex-col items-start rounded-2xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#1D4ED8] text-white">
                        <MedisysIcon name={mod.icon} size={18} />
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.08em] text-[#64748B] dark:text-slate-400">
                        {mod.num}
                      </span>
                    </div>
                    <div className="mt-3 font-display text-[13px] font-bold leading-snug text-[#0F172A] dark:text-white">
                      {mod.title}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569] dark:text-slate-300">
                      {mod.detail}
                    </p>
                  </div>
                )
              )
            : pulseNexVisionData.products.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => {
                    if (prod.id === "clinicpro" && onNavigate) {
                      onNavigate("clinicpro");
                    }
                  }}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: prod.color }}
                  >
                    <MedisysIcon name={prod.icon} size={18} />
                  </span>
                  <div>
                    <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                      {prod.name} ·{" "}
                      <span className="font-semibold text-[#0F766E]">
                        {prod.role}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] text-[#475569] dark:text-slate-300">
                      {prod.description}
                    </p>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
