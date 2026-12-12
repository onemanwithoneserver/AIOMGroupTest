import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { ClinicProIcon } from "../shared";
import { multiBranchData } from "./data";

export default function MultiBranchArchitectureDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"hierarchy" | "centre">("hierarchy");
  const [activeNodeId, setActiveNodeId] = useState(multiBranchData.hubNodes[0].id);

  const activeNode =
    multiBranchData.hubNodes.find((n) => n.id === activeNodeId) ??
    multiBranchData.hubNodes[0];

  const leftNodes = multiBranchData.hubNodes.slice(3, 6);
  const rightNodes = multiBranchData.hubNodes.slice(0, 3);

  return (
    <section
      id="clinicpro-multibranch"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-[650px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {multiBranchData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {multiBranchData.titleLead}{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                {multiBranchData.titleAccent}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              {multiBranchData.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Multi-branch architecture views"
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE7F6] bg-[#F7FAFE] p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {([
              { id: "hierarchy", label: "Enterprise Hierarchy" },
              { id: "centre", label: "ClinicPro at the Centre" },
            ] as const).map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="multiBranchTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeTab === "hierarchy" ? (
              <motion.div
                key="hierarchy"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {/* 6-Tier Connected Hierarchy Flow */}
                <div className="grid grid-cols-6 items-center gap-3">
                  {multiBranchData.hierarchy.map((tier, idx) => (
                    <motion.div
                      key={tier.label}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                      className="relative flex items-center"
                    >
                      <div
                        className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-3.5 text-white shadow-sm"
                        style={{ backgroundColor: tier.color }}
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/18 text-white">
                          <ClinicProIcon name={tier.icon} size={17} />
                        </span>
                        <span className="font-display text-[12.5px] font-extrabold leading-tight">
                          {tier.label}
                        </span>
                      </div>
                      {idx < multiBranchData.hierarchy.length - 1 && (
                        <ChevronRightIcon
                          sx={{ fontSize: 18 }}
                          className="pointer-events-none absolute top-1/2 -right-[14px] z-20 -translate-y-1/2 text-[#64748B]"
                          aria-hidden="true"
                        />
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* 3 Governance Pillars */}
                <div className="mt-7 grid grid-cols-3 gap-6">
                  {multiBranchData.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900/75"
                      style={{
                        borderTopWidth: "4px",
                        borderTopColor: pillar.accent,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                          style={{ backgroundColor: pillar.accent }}
                        >
                          <ClinicProIcon name={pillar.icon} size={20} />
                        </span>
                        <h3 className="font-display text-[17px] font-extrabold text-[#0F172A] dark:text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-[13.5px] leading-[1.6] text-[#475569] dark:text-slate-300">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-[12px] text-[#64748B] dark:text-slate-400">
                  {multiBranchData.note}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="centre"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-[#E1E9F5] bg-[#F7FAFE] p-8 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="relative grid grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] items-center gap-8">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1000 240"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {[40, 120, 200].map((y, idx) => {
                      const lActive = activeNodeId === leftNodes[idx].id;
                      const rActive = activeNodeId === rightNodes[idx].id;
                      return (
                        <g key={y}>
                          <path
                            d={`M355,${y} C405,${y} 415,120 445,120`}
                            fill="none"
                            stroke={lActive ? "#1D4ED8" : "#CBD9EC"}
                            strokeWidth={lActive ? "2.4" : "1.4"}
                            strokeDasharray={lActive ? "none" : "4 5"}
                          />
                          <path
                            d={`M645,${y} C595,${y} 585,120 555,120`}
                            fill="none"
                            stroke={rActive ? "#0F766E" : "#CBD9EC"}
                            strokeWidth={rActive ? "2.4" : "1.4"}
                            strokeDasharray={rActive ? "none" : "4 5"}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  <div className="relative z-10 space-y-3">
                    {leftNodes.map((node) => {
                      const isSel = activeNodeId === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onMouseEnter={() => setActiveNodeId(node.id)}
                          onClick={() => setActiveNodeId(node.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all ${
                            isSel
                              ? "border-[#1D4ED8] bg-white shadow-sm dark:border-sky-400 dark:bg-slate-900"
                              : "border-[#E1E9F5] bg-white/85 dark:border-slate-800 dark:bg-slate-900/70"
                          }`}
                        >
                          <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                            {node.label}
                          </span>
                          <span
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                            style={{ backgroundColor: node.color }}
                          >
                            <ClinicProIcon name={node.icon} size={17} />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative z-10 flex justify-center">
                    <div className="relative grid h-[196px] w-[196px] place-items-center rounded-full bg-[linear-gradient(135deg,#0B2545_0%,#1D4ED8_55%,#0F766E_100%)] text-center text-white shadow-[0_20px_44px_-14px_rgba(29,78,216,0.48)]">
                      <motion.div
                        aria-hidden="true"
                        animate={reducedMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed border-[#1D4ED8]/35"
                      />
                      <div>
                        <div className="font-display text-[22px] font-black tracking-tight">
                          ClinicPro
                        </div>
                        <div className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                          Connected Core
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 space-y-3">
                    {rightNodes.map((node) => {
                      const isSel = activeNodeId === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onMouseEnter={() => setActiveNodeId(node.id)}
                          onClick={() => setActiveNodeId(node.id)}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all ${
                            isSel
                              ? "border-[#0F766E] bg-white shadow-sm dark:border-teal-400 dark:bg-slate-900"
                              : "border-[#E1E9F5] bg-white/85 dark:border-slate-800 dark:bg-slate-900/70"
                          }`}
                        >
                          <span
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                            style={{ backgroundColor: node.color }}
                          >
                            <ClinicProIcon name={node.icon} size={17} />
                          </span>
                          <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                            {node.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#E1E9F5] bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                      style={{ backgroundColor: activeNode.color }}
                    >
                      <ClinicProIcon name={activeNode.icon} size={17} />
                    </span>
                    <div className="text-[13.5px] text-[#334155] dark:text-slate-200">
                      <strong className="text-[#0F172A] dark:text-white">
                        {activeNode.label}:
                      </strong>{" "}
                      {activeNode.detail}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
