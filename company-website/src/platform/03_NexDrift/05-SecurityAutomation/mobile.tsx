import { useState } from "react";
import { NexDriftIcon } from "../shared";
import { securityAutomationData } from "./data";

export default function SecurityAutomationMobile() {
  const [mode, setMode] = useState<"findings" | "automation">("findings");
  const activePillars =
    mode === "findings"
      ? securityAutomationData.securityPillars
      : securityAutomationData.automationPillars;

  return (
    <section
      id="nexdrift-security"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-12 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full space-y-10 px-5">
        <div>
          <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {securityAutomationData.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
            {securityAutomationData.titleStart}
            <span className="text-[#1D4ED8]">{securityAutomationData.titleAccent}</span>
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-[#E1E9F5] bg-[#F7FAFE] p-1 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
            <button
              type="button"
              onClick={() => setMode("findings")}
              className={`rounded-full py-2 text-[12px] font-semibold ${
                mode === "findings"
                  ? "bg-[#1D4ED8] text-white"
                  : "text-[#475569] dark:text-[var(--text-muted)]"
              }`}
            >
              Security Queue
            </button>
            <button
              type="button"
              onClick={() => setMode("automation")}
              className={`rounded-full py-2 text-[12px] font-semibold ${
                mode === "automation"
                  ? "bg-[#0F766E] text-white"
                  : "text-[#475569] dark:text-[var(--text-muted)]"
              }`}
            >
              Automation
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {activePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: pillar.accent }}
                >
                  <NexDriftIcon name={pillar.icon} size={16} />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {pillar.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E1E9F5] pt-8 dark:border-[var(--border)]">
          <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {securityAutomationData.evidenceEyebrow}
          </div>
          <h3 className="mt-1.5 font-display text-[22px] leading-[1.16] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
            {securityAutomationData.evidenceTitleStart}
            <span className="text-[#1D4ED8]">{securityAutomationData.evidenceTitleAccent}</span>
          </h3>

          <div className="mt-4 space-y-2.5">
            {securityAutomationData.integrations.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: group.accent }}
                  >
                    <NexDriftIcon name={group.icon} size={14} />
                  </span>
                  <span className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {group.category}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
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
