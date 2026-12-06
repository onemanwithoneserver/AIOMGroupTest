import { techStackGroups, techStackHeader } from "./data";

export default function TechStackMobile() {
  return (
    <section id="tech-stack" className="bg-white py-16 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full px-5">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#0E7490]" aria-hidden="true" />
            <span>{techStackHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {techStackHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {techStackHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {techStackHeader.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {techStackGroups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-[24px] border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <h3 className="font-display text-[16.5px] font-semibold tracking-[-0.02em]" style={{ color: group.color }}>
                {group.title}
              </h3>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.chips.map((chip) => (
                  <span
                    key={chip}
                    style={{ borderColor: group.chipBorder }}
                    className="inline-flex min-h-[34px] items-center rounded-full border bg-white px-3.5 py-1 text-[13px] font-medium text-[#111827] dark:bg-slate-800 dark:text-slate-100"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
