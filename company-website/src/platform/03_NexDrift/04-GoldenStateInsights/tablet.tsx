import { useState } from "react";
import { NexDriftIcon } from "../shared";
import { goldenStateData } from "./data";

export default function GoldenStateInsightsTablet() {
  const [activeTab, setActiveTab] = useState<"diff" | "inventory" | "predictive">("diff");

  return (
    <section
      id="nexdrift-goldenstate"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {goldenStateData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {goldenStateData.titleStart}
          <span className="text-[#1D4ED8]">{goldenStateData.titleAccent}</span>
        </h2>

        <div className="mt-5 inline-flex rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
          {[
            { id: "diff" as const, label: "Golden State Diff", accent: "#1D4ED8" },
            { id: "inventory" as const, label: "Living Inventory", accent: "#0F766E" },
            { id: "predictive" as const, label: "Predictive AI", accent: "#1D4ED8" },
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

        {activeTab === "diff" && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    Golden State vs Actual
                  </span>
                  <span className="rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                    09:30 Scan
                  </span>
                </div>
                <div className="mt-3 space-y-2 font-mono text-[12px]">
                  {goldenStateData.diffLines.map((line) => (
                    <div
                      key={line.key}
                      className="rounded-lg bg-[#F7FAFE] px-3 py-2 dark:bg-[var(--bg-soft)]"
                    >
                      <div className="text-[#475569] dark:text-[var(--text-muted)]">{line.key}</div>
                      <div className="mt-0.5 flex items-center justify-between">
                        <span className="text-[#0F172A] dark:text-slate-200">{line.golden}</span>
                        <span
                          className={`font-bold ${
                            line.status === "unauthorized" ? "text-[#DC2626]" : "text-[#B45309]"
                          }`}
                        >
                          → {line.actual}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#1D4ED8]/30 bg-[#EEF3FD]/70 p-4 dark:bg-[#1D4ED8]/15">
                <div className="font-display text-[15px] font-bold text-[#0B2545] dark:text-white">
                  NexDrift decides
                </div>
                <div className="mt-3 space-y-2.5">
                  {goldenStateData.decisions.map((dec) => {
                    const bgColor =
                      dec.tone === "teal"
                        ? "#0F766E"
                        : dec.tone === "red"
                          ? "#DC2626"
                          : "#1D4ED8";
                    return (
                      <div
                        key={dec.title}
                        className="flex items-start gap-2.5 rounded-lg bg-white p-3 dark:bg-[#0B172A]/80"
                      >
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                          style={{ backgroundColor: bgColor }}
                        >
                          <NexDriftIcon name={dec.icon} size={14} />
                        </span>
                        <div>
                          <div className="text-[13px] font-bold text-[#0F172A] dark:text-white">
                            {dec.title}
                          </div>
                          <div className="text-[11.5px] text-[#475569] dark:text-slate-300">
                            {dec.detail}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {goldenStateData.diffFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: feat.accent }}
                  >
                    <NexDriftIcon name={feat.icon} size={16} />
                  </span>
                  <div>
                    <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {feat.title}
                    </div>
                    <div className="text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                      {feat.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "inventory" && (
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {goldenStateData.inventoryFeatures.map((feat) => (
              <div
                key={feat.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: feat.accent }}
                >
                  <NexDriftIcon name={feat.icon} size={18} />
                </span>
                <div>
                  <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {feat.title}
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "predictive" && (
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {goldenStateData.predictiveFeatures.map((feat) => (
              <div
                key={feat.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: feat.accent }}
                >
                  <NexDriftIcon name={feat.icon} size={18} />
                </span>
                <div>
                  <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {feat.title}
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
