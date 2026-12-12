import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { NexDriftIcon } from "../shared";
import { estateModulesData } from "./data";

type EstateTab = "coverage" | "workspaces";

export default function EstateModulesDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<EstateTab>("coverage");

  const tabs: { id: EstateTab; label: string; accent: string }[] = [
    { id: "coverage", label: "Estate Coverage (39 Collectors)", accent: "#1D4ED8" },
    { id: "workspaces", label: "Eight Workspaces", accent: "#0F766E" },
  ];

  return (
    <section
      id="nexdrift-estate"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-16 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        {/* Header + Tab Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {estateModulesData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {estateModulesData.titleStart}
              <span className="text-[#1D4ED8]">{estateModulesData.titleAccent}</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
              {estateModulesData.subtitle}
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#E1E9F5] bg-[#F7FAFE] p-1 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-[var(--text-muted)] dark:hover:text-[var(--text)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nexdriftEstateTab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: tab.accent }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "coverage" ? (
            <motion.div
              key="coverage"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 grid grid-cols-[270px_1fr] items-start gap-6"
            >
              {/* Left 3 Headline Metrics Column */}
              <div className="flex flex-col gap-3.5">
                {estateModulesData.stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
                  >
                    <div
                      className="font-display text-[42px] leading-none font-extrabold tracking-[-0.03em]"
                      style={{ color: stat.accent }}
                    >
                      {stat.value}
                    </div>
                    <p className="mt-2 text-[13.5px] leading-[1.45] font-medium text-[#475569] dark:text-[var(--text-muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right 8 Coverage Domain Cards */}
              <div className="grid grid-cols-2 gap-3.5">
                {estateModulesData.domains.map((domain) => (
                  <div
                    key={domain.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E1E9F5] bg-white p-4 transition-shadow hover:shadow-md dark:border-[var(--border)] dark:bg-[var(--bg)]"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: domain.accent }}
                    >
                      <NexDriftIcon name={domain.icon} size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                        {domain.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {domain.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#E1E9F5] bg-[#F7FAFE] px-2 py-0.5 text-[11.5px] font-medium text-[#475569] dark:border-[var(--border)] dark:bg-[var(--bg-soft)] dark:text-[var(--text-muted)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="workspaces"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="mt-8 grid grid-cols-4 gap-4"
            >
              {estateModulesData.workspaces.map((ws) => (
                <div
                  key={ws.title}
                  className="flex flex-col rounded-xl border border-[#E1E9F5] bg-[#F7FAFE]/75 p-5 transition-shadow hover:bg-white hover:shadow-md dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs"
                    style={{ backgroundColor: ws.accent }}
                  >
                    <NexDriftIcon name={ws.icon} size={20} />
                  </span>
                  <h3 className="mt-3.5 font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {ws.title}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {ws.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[13px] leading-snug text-[#475569] dark:text-[var(--text-muted)]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: ws.accent }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
