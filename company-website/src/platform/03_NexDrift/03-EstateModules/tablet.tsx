import { useState } from "react";
import { NexDriftIcon } from "../shared";
import { estateModulesData } from "./data";

export default function EstateModulesTablet() {
  const [activeTab, setActiveTab] = useState<"coverage" | "workspaces">("coverage");

  return (
    <section
      id="nexdrift-estate"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-14 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[540px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {estateModulesData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {estateModulesData.titleStart}
              <span className="text-[#1D4ED8]">{estateModulesData.titleAccent}</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[#E1E9F5] bg-[#F7FAFE] p-1 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
            {[
              { id: "coverage" as const, label: "Estate Coverage", accent: "#1D4ED8" },
              { id: "workspaces" as const, label: "Eight Workspaces", accent: "#0F766E" },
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
        </div>

        {activeTab === "coverage" ? (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {estateModulesData.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
                >
                  <div
                    className="font-display text-[32px] leading-none font-extrabold"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </div>
                  <p className="mt-1.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {estateModulesData.domains.map((domain) => (
                <div
                  key={domain.title}
                  className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: domain.accent }}
                  >
                    <NexDriftIcon name={domain.icon} size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                      {domain.title}
                    </div>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#475569] dark:text-[var(--text-muted)]">
                      {domain.items.join(" · ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {estateModulesData.workspaces.map((ws) => (
              <div
                key={ws.title}
                className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE]/75 p-4 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: ws.accent }}
                  >
                    <NexDriftIcon name={ws.icon} size={18} />
                  </span>
                  <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {ws.title}
                  </div>
                </div>
                <ul className="mt-2.5 space-y-1">
                  {ws.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]"
                    >
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
