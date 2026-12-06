import { assetUrl, clientLogos, clientsCopy } from "./data";

export default function ClientsTablet() {
  return (
    <section
      aria-label="Our Clients"
      className="border-y border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto mb-7 w-full max-w-[900px] px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-[#0F766E]" aria-hidden="true" />
          <span>{clientsCopy.badge}</span>
        </div>
        <h2 className="mt-3 font-display text-[25px] font-semibold tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
          {clientsCopy.heading}
        </h2>
      </div>

      <div className="marquee-container relative overflow-hidden">
        <div className="marquee-track items-center gap-4 px-4">
          {clientLogos.map((client) => (
            <div
              key={client.file}
              title={client.name}
              className="flex h-[68px] w-[184px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E9F5] bg-white px-4 dark:border-slate-700/80 dark:bg-slate-900/90"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt={client.name}
                width={150}
                height={52}
                loading="lazy"
                decoding="async"
                className={`max-h-[50px] w-auto max-w-[144px] object-contain opacity-75 grayscale ${
                  client.darkBg ? "invert dark:invert-0" : ""
                }`}
              />
            </div>
          ))}
          {clientLogos.map((client) => (
            <div
              key={`${client.file}-dup`}
              aria-hidden="true"
              className="flex h-[68px] w-[184px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E9F5] bg-white px-4 dark:border-slate-700/80 dark:bg-slate-900/90"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt=""
                width={150}
                height={52}
                loading="lazy"
                decoding="async"
                className={`max-h-[50px] w-auto max-w-[144px] object-contain opacity-75 grayscale ${
                  client.darkBg ? "invert dark:invert-0" : ""
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
