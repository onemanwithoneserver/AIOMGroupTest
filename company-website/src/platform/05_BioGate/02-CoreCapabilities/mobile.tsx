import { BioGateIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

export default function CoreCapabilitiesMobile() {
  return (
    <section
      id="biogate-capabilities"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {coreCapabilitiesData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {coreCapabilitiesData.titleStart}
          <span className="text-[#1D4ED8]">{coreCapabilitiesData.titleAccent}</span>
        </h2>

        <div className="mt-5 space-y-3">
          {coreCapabilitiesData.capabilities.map((cap) => (
            <div
              key={cap.num}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: cap.accent }}
              >
                <BioGateIcon name={cap.icon} size={16} />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {cap.title}
                </div>
                <p className="mt-1 text-[12px] leading-snug text-[#475569] dark:text-[var(--text-muted)]">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
