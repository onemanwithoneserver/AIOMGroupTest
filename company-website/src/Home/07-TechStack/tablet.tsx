import ScrollReveal from "../../components/animations/ScrollReveal";
import { techStackGroups, techStackHeader } from "./data";

export default function TechStackTablet() {
  return (
    <section id="tech-stack" className="bg-white py-20 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[900px] px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#0E7490]" aria-hidden="true" />
            <span>{techStackHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[40px] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {techStackHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {techStackHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {techStackHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-5">
          {techStackGroups.map((group) => (
            <div
              key={group.id}
              className="flex h-full flex-col rounded-[24px] border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em]" style={{ color: group.color }}>
                {group.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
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
