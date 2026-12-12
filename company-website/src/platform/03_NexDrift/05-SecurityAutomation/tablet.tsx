import { useState } from "react";
import { NexDriftIcon } from "../shared";
import { securityAutomationData } from "./data";

export default function SecurityAutomationTablet() {
  const [mode, setMode] = useState<"findings" | "automation">("findings");
  const activePillars =
    mode === "findings"
      ? securityAutomationData.securityPillars
      : securityAutomationData.automationPillars;

  return (
    <section
      id="nexdrift-security"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-14 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[960px] space-y-12 px-7">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[540px]">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                {securityAutomationData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
                {securityAutomationData.titleStart}
                <span className="text-[#1D4ED8]">{securityAutomationData.titleAccent}</span>
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#E1E9F5] bg-[#F7FAFE] p-1 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
              {[
                { id: "findings" as const, label: "Security Queue", accent: "#1D4ED8" },
                { id: "automation" as const, label: "Automation", accent: "#0F766E" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold ${
                    mode === tab.id
                      ? "text-white"
                      : "text-[#475569] dark:text-[var(--text-muted)]"
                  }`}
                  style={mode === tab.id ? { backgroundColor: tab.accent } : undefined}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {activePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: pillar.accent }}
                >
                  <NexDriftIcon name={pillar.icon} size={18} />
                </span>
                <div>
                  <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {pillar.title}
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E1E9F5] pt-10 dark:border-[var(--border)]">
          <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {securityAutomationData.evidenceEyebrow}
          </div>
          <h3 className="mt-2 font-display text-[28px] leading-[1.15] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
            {securityAutomationData.evidenceTitleStart}
            <span className="text-[#1D4ED8]">{securityAutomationData.evidenceTitleAccent}</span>
          </h3>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {securityAutomationData.integrations.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: group.accent }}
                  >
                    <NexDriftIcon name={group.icon} size={15} />
                  </span>
                  <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {group.category}
                  </span>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-[#475569] dark:text-[var(--text-muted)]">
                  {group.tools.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
