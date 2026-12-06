import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import { industriesHeader, industriesServed, industryStyles } from "./data";

export default function IndustriesMobile() {
  return (
    <section
      id="industries"
      className="border-y border-[#E1E9F5] bg-[#F4F8FD] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <ScrollReveal className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{industriesHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {industriesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {industriesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {industriesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4">
          {industriesServed.map((item, idx) => {
            const style = industryStyles[item.icon];
            return (
              <ScrollReveal key={item.id} delay={idx * 0.05}>
                <article className="group liquid-glass relative flex flex-col overflow-hidden rounded-[8px] p-5">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
                    style={{ background: style.accentBar }}
                  />
                  <div className="flex items-center gap-3">
                    <Icon3D name={item.icon} size={28} />
                    <h3 className="font-display text-[18px] font-semibold text-[#111827] dark:text-[var(--text)]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
