import { useState } from "react";
import { NexDriftIcon } from "../shared";
import { estateModulesData } from "./data";

export default function EstateModulesMobile() {
  const [activeTab, setActiveTab] = useState<"coverage" | "workspaces">("coverage");

  return (
    <section
      id="nexdrift-estate"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-12 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {estateModulesData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {estateModulesData.titleStart}
          <span className="text-[#1D4ED8]">{estateModulesData.titleAccent}</span>
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-[#E1E9F5] bg-[#F7FAFE] p-1 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
          <button
            type="button"
            onClick={() => setActiveTab("coverage")}
            className={`rounded-full py-2 text-[12px] font-semibold ${
              activeTab === "coverage"
                ? "bg-[#1D4ED8] text-white"
                : "text-[#475569] dark:text-[var(--text-muted)]"
            }`}
          >
            Estate Coverage
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("workspaces")}
            className={`rounded-full py-2 text-[12px] font-semibold ${
              activeTab === "workspaces"
                ? "bg-[#0F766E] text-white"
                : "text-[#475569] dark:text-[var(--text-muted)]"
            }`}
          >
            8 Workspaces
          </button>
        </div>

        {activeTab === "coverage" ? (
          <div className="mt-5 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {estateModulesData.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3 text-center dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
                >
                  <div
                    className="font-display text-[24px] leading-none font-extrabold"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10.5px] leading-tight text-[#475569] dark:text-[var(--text-muted)]">
                    {stat.label.split(":")[0]}
                  </div>
                </div>
              ))}
            </div>
            {estateModulesData.domains.map((domain) => (
              <div
                key={domain.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: domain.accent }}
                >
                  <NexDriftIcon name={domain.icon} size={16} />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {domain.title}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    {domain.items.join(" · ")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {estateModulesData.workspaces.map((ws) => (
              <div
                key={ws.title}
                className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: ws.accent }}
                  >
                    <NexDriftIcon name={ws.icon} size={16} />
                  </span>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {ws.title}
                  </div>
                </div>
                <div className="mt-2 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                  {ws.bullets.join(" · ")}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
