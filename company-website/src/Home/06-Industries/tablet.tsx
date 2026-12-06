import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  industriesHeader,
  industriesServed,
  IndustryOutlineIcon,
} from "./data";

export default function IndustriesTablet() {
  return (
    <section
      id="industries"
      className="border-y border-[#E1E9F5] bg-[#F4F8FD] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[900px] px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{industriesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[40px] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {industriesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {industriesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {industriesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-5">
          {industriesServed.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col rounded-[24px] border border-[#E1E9F5] bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75"
            >
              <div
                className="grid h-12 w-12 place-items-center rounded-2xl border border-[#E1E9F5]/80 dark:border-slate-700/70"
                style={{ backgroundColor: item.bgTint }}
              >
                <IndustryOutlineIcon icon={item.icon} color={item.color} />
              </div>

              <h3 className="mt-4 font-display text-[19px] font-semibold text-[#111827] dark:text-[var(--text)]">
                {item.title}
              </h3>

              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
