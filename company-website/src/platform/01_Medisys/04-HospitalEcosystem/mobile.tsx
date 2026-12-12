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
        <h2 className="mt-2 font-display text-[26px] font-extrabold leading-[1.15] text-[#0F172A] dark:text-white">
          One Connected{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            Hospital Platform
          </span>
        </h2>

        <div className="mt-4 flex gap-2">
          {([
            { id: "hub", label: "10 Modules" },
            { id: "suite", label: "PulseNeX Suite" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full border px-3.5 py-1.5 text-[12px] font-bold ${
                activeTab === tab.id
                  ? "border-transparent bg-[#1D4ED8] text-white"
                  : "border-[#E1E9F5] bg-white text-[#475569] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-2.5">
          {activeTab === "hub"
            ? [...hospitalHubData.leftModules, ...hospitalHubData.rightModules].map(
                (mod) => (
                  <div
                    key={mod.id}
                    className="flex items-center gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#1D4ED8] font-display text-[11px] font-extrabold text-white">
                      {mod.num}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                        {mod.title}
                      </div>
                    </div>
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
                    <div className="font-display text-[14px] font-extrabold text-[#0F172A] dark:text-white">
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
