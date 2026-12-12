import { BioGateIcon } from "../shared";
import { commandModulesData } from "./data";

export default function CommandModulesMobile() {
  return (
    <section
      id="biogate-modules"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-12 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {commandModulesData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {commandModulesData.titleStart}
          <span className="text-[#1D4ED8]">{commandModulesData.titleAccent}</span>
        </h2>

        <div className="mt-5 space-y-2.5">
          {commandModulesData.modules.map((mod) => (
            <div
              key={mod.id}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: mod.accent }}
              >
                <BioGateIcon name={mod.icon} size={16} />
              </span>
              <div>
                <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {mod.title}
                </div>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                  {mod.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
