import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import { NexDriftIcon } from "../shared";
import { trustAdoptionData } from "./data";

export default function TrustAdoptionTablet() {
  const [activeTab, setActiveTab] = useState<"trust" | "value" | "availability">("trust");

  return (
    <section
      id="nexdrift-trust"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {trustAdoptionData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {trustAdoptionData.titleStart}
          <span className="text-[#1D4ED8]">{trustAdoptionData.titleAccent}</span>
        </h2>

        <div className="mt-5 inline-flex rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
          {[
            { id: "trust" as const, label: "Security & Deploy", accent: "#1D4ED8" },
            { id: "value" as const, label: "Value & Adoption", accent: "#0F766E" },
            { id: "availability" as const, label: "Availability", accent: "#1D4ED8" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold ${
                activeTab === tab.id
                  ? "text-white"
                  : "text-[#475569] dark:text-[var(--text-muted)]"
              }`}
              style={activeTab === tab.id ? { backgroundColor: tab.accent } : undefined}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "trust" && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3.5">
              {trustAdoptionData.trustPillars.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: item.accent }}
                  >
                    <NexDriftIcon name={item.icon} size={18} />
                  </span>
                  <div>
                    <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#0B172A] px-5 py-3.5 text-[12.5px] font-medium text-slate-200">
              {trustAdoptionData.deploymentSpecs.join(" · ")}
            </div>
          </div>
        )}

        {activeTab === "value" && (
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {trustAdoptionData.adoptionPath.map((phase) => (
              <div
                key={phase.step}
                className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[12px] font-bold text-white"
                  style={{ backgroundColor: phase.accent }}
                >
                  {phase.step}
                </span>
                <div className="mt-2.5 font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {phase.title}
                </div>
                <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "availability" && (
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]">
              <div className="font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                Available today
              </div>
              <div className="mt-3 space-y-2">
                {trustAdoptionData.availableToday.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-[12.5px]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                      <CheckIcon sx={{ fontSize: 11 }} />
                    </span>
                    <span className="text-[#0F172A] dark:text-[var(--text)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]">
              <div className="font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                Pilot & roadmap
              </div>
              <div className="mt-3 space-y-2">
                {trustAdoptionData.pilotRoadmap.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-[12.5px]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
                      <ScheduleOutlinedIcon sx={{ fontSize: 11 }} />
                    </span>
                    <span className="text-[#475569] dark:text-[var(--text-muted)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
