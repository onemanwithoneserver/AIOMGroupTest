import { useState } from "react";
import { NexDriftIcon } from "../shared";
import { goldenStateData } from "./data";

export default function GoldenStateInsightsMobile() {
  const [activeTab, setActiveTab] = useState<"diff" | "inventory" | "predictive">("diff");

  const activeFeatures =
    activeTab === "diff"
      ? goldenStateData.diffFeatures
      : activeTab === "inventory"
        ? goldenStateData.inventoryFeatures
        : goldenStateData.predictiveFeatures;

  return (
    <section
      id="nexdrift-goldenstate"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {goldenStateData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {goldenStateData.titleStart}
          <span className="text-[#1D4ED8]">{goldenStateData.titleAccent}</span>
        </h2>

        <div className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
          {[
            { id: "diff" as const, label: "Live Diff", accent: "#1D4ED8" },
            { id: "inventory" as const, label: "Inventory", accent: "#0F766E" },
            { id: "predictive" as const, label: "Predict AI", accent: "#1D4ED8" },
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

        {activeTab === "diff" && (
          <div className="mt-4 rounded-xl border border-[#1D4ED8]/25 bg-white p-3.5 font-mono text-[11.5px] dark:bg-[var(--bg)]">
            {goldenStateData.diffLines.map((line) => (
              <div
                key={line.key}
                className="flex items-center justify-between border-b border-[#E1E9F5] py-1.5 last:border-b-0 dark:border-[var(--border)]"
              >
                <span className="text-[#475569] dark:text-[var(--text-muted)]">{line.key}</span>
                <span
                  className={`font-bold ${
                    line.status === "unauthorized" ? "text-[#DC2626]" : "text-[#0F766E]"
                  }`}
                >
                  {line.actual}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 space-y-2.5">
          {activeFeatures.map((feat) => (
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
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
