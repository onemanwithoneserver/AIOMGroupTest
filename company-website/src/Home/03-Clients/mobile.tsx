import { assetUrl, clientLogos, clientsCopy } from "./data";

export default function ClientsMobile() {
  return (
    <section
      aria-label="Our Clients"
      className="border-y border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto mb-6 w-full px-5 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-[#0F766E]" aria-hidden="true" />
          <span>{clientsCopy.badge}</span>
        </div>
        <h2 className="mt-2.5 font-display text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
          {clientsCopy.heading}
        </h2>
      </div>

      <div className="marquee-container relative overflow-hidden">
        <div className="marquee-track items-center gap-3 px-3">
          {clientLogos.map((client) => (
            <div
              key={client.file}
              title={client.name}
              className="flex h-[64px] w-[164px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E9F5] bg-white px-3.5 dark:border-slate-700/80 dark:bg-slate-900/90"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt={client.name}
                width={136}
                height={46}
                loading="lazy"
                decoding="async"
                className={`max-h-[44px] w-auto max-w-[130px] object-contain opacity-75 grayscale ${
                  client.darkBg ? "invert dark:invert-0" : ""
                }`}
              />
            </div>
          ))}
          {clientLogos.map((client) => (
            <div
              key={`${client.file}-dup`}
              aria-hidden="true"
              className="flex h-[64px] w-[164px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E9F5] bg-white px-3.5 dark:border-slate-700/80 dark:bg-slate-900/90"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt=""
                width={136}
                height={46}
                loading="lazy"
                decoding="async"
                className={`max-h-[44px] w-auto max-w-[130px] object-contain opacity-75 grayscale ${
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
