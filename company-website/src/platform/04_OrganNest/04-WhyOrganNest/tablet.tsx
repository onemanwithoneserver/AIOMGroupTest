import { OrganNestIcon } from "../shared";
import { whyOrganNestData } from "./data";

export default function WhyOrganNestTablet() {
  return (
    <section
      id="organnest-why"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {whyOrganNestData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {whyOrganNestData.titleStart}
          <span className="text-[#1D4ED8]">{whyOrganNestData.titleAccent}</span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          {whyOrganNestData.benefits.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: item.accent }}
              >
                <OrganNestIcon name={item.icon} size={18} />
              </span>
              <div>
                <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {item.title}
                </div>
                <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
