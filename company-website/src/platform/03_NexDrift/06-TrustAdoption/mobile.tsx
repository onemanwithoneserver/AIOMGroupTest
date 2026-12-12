import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import { NexDriftIcon } from "../shared";
import { trustAdoptionData } from "./data";

export default function TrustAdoptionMobile() {
  const [activeTab, setActiveTab] = useState<"trust" | "value" | "availability">("trust");

  return (
    <section
      id="nexdrift-trust"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {trustAdoptionData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {trustAdoptionData.titleStart}
          <span className="text-[#1D4ED8]">{trustAdoptionData.titleAccent}</span>
        </h2>

        <div className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
          {[
            { id: "trust" as const, label: "Security", accent: "#1D4ED8" },
            { id: "value" as const, label: "Adoption", accent: "#0F766E" },
            { id: "availability" as const, label: "Pilot", accent: "#1D4ED8" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full py-1.5 text-[11.5px] font-semibold ${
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
          <div className="mt-4 space-y-2.5">
            {trustAdoptionData.trustPillars.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  <NexDriftIcon name={item.icon} size={16} />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "value" && (
          <div className="mt-4 space-y-2.5">
            {trustAdoptionData.adoptionPath.map((phase) => (
              <div
                key={phase.step}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
                  style={{ backgroundColor: phase.accent }}
                >
                  {phase.step}
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {phase.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    {phase.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "availability" && (
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]">
              <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                Available today
              </div>
              <div className="mt-2.5 space-y-1.5">
                {trustAdoptionData.availableToday.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-[12px]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                      <CheckIcon sx={{ fontSize: 11 }} />
                    </span>
                    <span className="text-[#0F172A] dark:text-[var(--text)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]">
              <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                Pilot & roadmap
              </div>
              <div className="mt-2.5 space-y-1.5">
                {trustAdoptionData.pilotRoadmap.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-[12px]">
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
