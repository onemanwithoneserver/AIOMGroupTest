import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { ClinicProIcon } from "../shared";
import { aiDifferentiatorData } from "./data";

export default function AiDifferentiatorDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(aiDifferentiatorData.capabilities[0].id);

  const active =
    aiDifferentiatorData.capabilities.find((c) => c.id === activeId) ??
    aiDifferentiatorData.capabilities[0];

  return (
    <section
      id="clinicpro-ai"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="grid grid-cols-12 items-center gap-12 xl:gap-14">
          {/* Left: Interactive Dark AI Command Preview */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#1E3A6D] bg-[#0B1E47] p-6 text-white shadow-[0_26px_58px_-20px_rgba(11,30,71,0.52)]">
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-xl text-white shadow-sm"
                    style={{ backgroundColor: active.accent }}
                  >
                    <ClinicProIcon name={active.icon} size={19} />
                  </span>
                  <div>
                    <div className="font-display text-[15px] font-extrabold text-white">
                      {active.title}
                    </div>
                    <div className="text-[10.5px] font-semibold text-[#5EEAD4]">
                      {active.previewBadge}
                    </div>
                  </div>
                </div>

                {/* Subtle animated voice / processing bars */}
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[8, 16, 11, 20, 12].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        reducedMotion
                          ? undefined
                          : { scaleY: [0.55, 1.15, 0.65] }
                      }
                      transition={{
                        duration: 1.2,
                        delay: i * 0.14,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{ height: h }}
                      className="w-1 rounded-full bg-[#4ADE80]"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 min-h-[190px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3.5"
                  >
                    <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4">
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-300">
                        Input
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.58] text-white">
                        {active.previewPrompt}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#4ADE80]/30 bg-[#0F766E]/25 p-4">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#4ADE80]">
                        <ClinicProIcon name="check" size={13} />
                        <span>ClinicPro Output</span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.58] text-slate-100">
                        {active.previewOutput}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3.5 text-[11px] text-slate-300">
                <span>{active.previewFooter}</span>
                <span className="font-bold text-[#4ADE80]">Human-in-the-Loop</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Split with Interactive Capability Cards */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            className="col-span-7"
          >
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {aiDifferentiatorData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {aiDifferentiatorData.titleLead}{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                {aiDifferentiatorData.titleAccent}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#475569] dark:text-slate-300">
              {aiDifferentiatorData.subtitle}
            </p>

            <div className="mt-6 space-y-3">
              {aiDifferentiatorData.capabilities.map((cap) => {
                const isSelected = cap.id === active.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    onMouseEnter={() => setActiveId(cap.id)}
                    className={`flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#1D4ED8] bg-white shadow-sm dark:border-sky-400 dark:bg-slate-900"
                        : "border-[#E1E9F5] bg-white/75 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60"
                    }`}
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-xs"
                      style={{ backgroundColor: cap.accent }}
                    >
                      <ClinicProIcon name={cap.icon} size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-[15.5px] font-extrabold text-[#0F172A] dark:text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.58] text-[#475569] dark:text-slate-300">
                        {cap.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-[12px] text-[#64748B] dark:text-slate-400">
              {aiDifferentiatorData.disclaimer}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
