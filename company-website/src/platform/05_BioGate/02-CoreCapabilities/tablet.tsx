import { BioGateIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

export default function CoreCapabilitiesTablet() {
  return (
    <section
      id="biogate-capabilities"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {coreCapabilitiesData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {coreCapabilitiesData.titleStart}
          <span className="text-[#1D4ED8]">{coreCapabilitiesData.titleAccent}</span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          {coreCapabilitiesData.capabilities.map((cap) => (
            <div
              key={cap.num}
              className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: cap.accent }}
                >
                  <BioGateIcon name={cap.icon} size={18} />
                </span>
                <span className="font-mono text-[12px] font-bold" style={{ color: cap.accent }}>
                  {cap.num}
                </span>
              </div>
              <div className="mt-3 font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                {cap.title}
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#475569] dark:text-[var(--text-muted)]">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
