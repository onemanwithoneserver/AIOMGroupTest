import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { PlatformReveal } from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { commandModulesData } from "./data";

export default function CommandModulesDesktop() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(commandModulesData.modules[0].id);

  const activeModule =
    commandModulesData.modules.find((m) => m.id === selectedId) ??
    commandModulesData.modules[0];

  return (
    <section
      id="biogate-modules"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-16 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        <PlatformReveal className="max-w-[700px]">
          <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {commandModulesData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
            {commandModulesData.titleStart}
            <span className="text-[#1D4ED8]">{commandModulesData.titleAccent}</span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
            {commandModulesData.subtitle}
          </p>
        </PlatformReveal>

        {/* 4x2 Interactive Command Module Grid */}
        <div className="mt-8 grid grid-cols-4 gap-4">
          {commandModulesData.modules.map((mod) => {
            const isSelected = mod.id === selectedId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedId(mod.id)}
                className={`group flex cursor-pointer flex-col rounded-xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#1D4ED8] bg-[#F7FAFE] shadow-md dark:bg-[var(--bg-soft)]"
                    : "border-[#E1E9F5] bg-white hover:border-[#1D4ED8]/45 hover:bg-[#F7FAFE]/60 dark:border-[var(--border)] dark:bg-[var(--bg)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs transition-transform group-hover:scale-105"
                    style={{ backgroundColor: mod.accent }}
                  >
                    <BioGateIcon name={mod.icon} size={20} />
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: `${mod.accent}16`,
                      color: mod.accent,
                    }}
                  >
                    {mod.badge}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-[16px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                  {mod.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Module Spotlight Bar */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="platform-dark-console flex items-center justify-between gap-6 rounded-xl border border-[#1E293B] bg-[#0B172A] px-6 py-4 text-white"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: activeModule.accent }}
                >
                  <BioGateIcon name={activeModule.icon} size={22} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[16px] font-bold text-white">
                      {activeModule.title}
                    </span>
                    <span className="rounded-full border border-[#5EEAD4]/30 bg-[#0F766E]/30 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5EEAD4]">
                      {activeModule.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-300">
                    {activeModule.detail}
                  </p>
                </div>
              </div>
              <span className="hidden shrink-0 font-mono text-[11px] text-[#5EEAD4] xl:inline">
                BIOGATE 2035 · MODULE READY
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
