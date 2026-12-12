import { OrganNestIcon } from "../shared";
import { howOrganNestData } from "./data";

export default function HowOrganNestMobile() {
  return (
    <section
      id="organnest-how"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-white py-12 dark:border-[var(--border)] dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {howOrganNestData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {howOrganNestData.titleStart}
          <span className="text-[#1D4ED8]">{howOrganNestData.titleAccent}</span>
        </h2>

        <div className="mt-5 space-y-3">
          {howOrganNestData.steps.map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: step.accent }}
              >
                <OrganNestIcon name={step.icon} size={17} />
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
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
