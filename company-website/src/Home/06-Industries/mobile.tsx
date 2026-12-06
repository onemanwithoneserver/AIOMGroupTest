import {
  industriesHeader,
  industriesServed,
  IndustryOutlineIcon,
} from "./data";

export default function IndustriesMobile() {
  return (
    <section
      id="industries"
      className="border-y border-[#E1E9F5] bg-[#F4F8FD] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="mb-10 text-center">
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
        </div>

        <div className="grid grid-cols-1 gap-4">
          {industriesServed.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-[24px] border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75"
            >
              <div
                className="grid h-11 w-11 place-items-center rounded-2xl border border-[#E1E9F5]/80 dark:border-slate-700/70"
                style={{ backgroundColor: item.bgTint }}
              >
                <IndustryOutlineIcon icon={item.icon} color={item.color} />
              </div>

              <h3 className="mt-4 font-display text-[18px] font-semibold text-[#111827] dark:text-[var(--text)]">
                {item.title}
              </h3>

              <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
