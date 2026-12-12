import { useState } from "react";
import { assetUrl } from "../../../components/data/siteData";
import { MedisysIcon } from "../shared";
import {
  hospitalHubData,
  pulseNexVisionData,
  type HospitalEcosystemProps,
} from "./data";

export default function HospitalEcosystemTablet({
  onNavigate,
}: HospitalEcosystemProps) {
  const [activeTab, setActiveTab] = useState<"hub" | "suite">("hub");

  return (
    <section
      id="medisys-ecosystem"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          MEDISYS™ ARCHITECTURE
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          One Connected{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            Hospital Platform
          </span>
        </h2>

        <div className="mt-5 flex gap-2">
          {([
            { id: "hub", label: "10-Module Hub" },
            { id: "suite", label: "PulseNeX Suite" },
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
          {activeTab === "hub" ? (
            <div className="grid grid-cols-2 gap-3.5">
              {[...hospitalHubData.leftModules, ...hospitalHubData.rightModules].map(
                (mod) => (
                  <div
                    key={mod.id}
                    className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#EEF3FD] font-display text-[11.5px] font-extrabold text-[#1D4ED8] dark:bg-sky-950 dark:text-sky-300">
                      {mod.num}
                    </span>
                    <div>
                      <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        {mod.title}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-[#475569] dark:text-slate-300">
                        {mod.detail}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {pulseNexVisionData.products.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => {
                    if (prod.id === "clinicpro" && onNavigate) {
                      onNavigate("clinicpro");
                    }
                  }}
                  className="cursor-pointer rounded-2xl border border-[#E1E9F5] bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: prod.color }}
                    >
                      <MedisysIcon name={prod.icon} size={18} />
                    </span>
                    <div>
                      <div className="font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
                        {prod.name}
                      </div>
                      <div className="text-[11.5px] font-semibold text-[#0F766E]">
                        {prod.role}
                      </div>
                    </div>
                  </div>
                  <img
                    src={assetUrl(prod.image)}
                    alt={prod.name}
                    loading="lazy"
                    className="mt-3 aspect-[16/9] w-full rounded-xl object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
