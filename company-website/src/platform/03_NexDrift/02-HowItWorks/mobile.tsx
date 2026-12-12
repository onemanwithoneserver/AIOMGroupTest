import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { NexDriftIcon } from "../shared";
import { howItWorksData } from "./data";

export default function HowItWorksMobile() {
  const [activeTab, setActiveTab] = useState<"flow" | "compare">("flow");

  return (
    <section
      id="nexdrift-how"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {howItWorksData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {howItWorksData.titleStart}
          <span className="text-[#1D4ED8]">{howItWorksData.titleAccent}</span>
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
          <button
            type="button"
            onClick={() => setActiveTab("flow")}
            className={`rounded-full py-2 text-[12px] font-semibold ${
              activeTab === "flow"
                ? "bg-[#1D4ED8] text-white"
                : "text-[#475569] dark:text-[var(--text-muted)]"
            }`}
          >
            5-Step Flow
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("compare")}
            className={`rounded-full py-2 text-[12px] font-semibold ${
              activeTab === "compare"
                ? "bg-[#0F766E] text-white"
                : "text-[#475569] dark:text-[var(--text-muted)]"
            }`}
          >
            Before & After
          </button>
        </div>

        {activeTab === "flow" ? (
          <div className="mt-5 space-y-3">
            {howItWorksData.steps.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: step.accent }}
                >
                  <NexDriftIcon name={step.icon} size={17} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#0F766E]">
                      {step.num}
                    </span>
                    <span className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {step.title}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#475569] dark:text-[var(--text-muted)]">
                    {step.shortDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {howItWorksData.comparisons.map((row) => (
              <div
                key={row.challenge}
                className="rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <div className="text-[13px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {row.challenge}
                </div>
                <div className="mt-2 flex items-start gap-2 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                    <CloseIcon sx={{ fontSize: 11 }} />
                  </span>
                  <span>{row.withoutText}</span>
                </div>
                <div className="mt-1.5 flex items-start gap-2 text-[12px] font-semibold text-[#0F172A] dark:text-white">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                    <CheckIcon sx={{ fontSize: 11 }} />
                  </span>
                  <span>{row.withText}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
