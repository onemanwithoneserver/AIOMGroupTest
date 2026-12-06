import { assetUrl, clientLogos } from "../../data/siteData";

export default function Clients() {
  return (
    <section
      aria-label="Our Clients"
      className="border-y border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto mb-9 w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)] text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#4B5563] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <span
            className="h-2 w-2 rounded-full bg-[#0F766E]"
            aria-hidden="true"
          />
          <span>OUR CLIENTS</span>
        </div>
        <h2 className="mt-3 font-display text-[24px] font-semibold tracking-[-0.02em] text-[#111827] sm:text-[28px] dark:text-[var(--text)]">
          Trusted by 40+ enterprises across 5+ countries
        </h2>
      </div>

      {/* Auto-scrolling marquee (0 to -50% over 36s, linear, infinite, pause on hover, 8% edge fade) */}
      <div className="marquee-container relative mx-auto max-w-[1440px] overflow-hidden">
        <div className="marquee-track items-center gap-4 px-4">
          {clientLogos.map((client) => (
            <div
              key={client.file}
              title={client.name}
              className="flex h-[72px] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E9F5] bg-white px-4 transition-colors duration-200 hover:border-[#1D4ED8]/40 dark:border-slate-700/80 dark:bg-slate-900/90"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt={client.name}
                width={160}
                height={56}
                loading="lazy"
                decoding="async"
                className={`max-h-[56px] w-auto max-w-[156px] object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 ${
                  client.darkBg ? "invert dark:invert-0" : ""
                }`}
              />
            </div>
          ))}

          {/* Repeated set once for seamless loop, marked aria-hidden */}
          {clientLogos.map((client) => (
            <div
              key={`${client.file}-dup`}
              aria-hidden="true"
              className="flex h-[72px] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E9F5] bg-white px-4 transition-colors duration-200 hover:border-[#1D4ED8]/40 dark:border-slate-700/80 dark:bg-slate-900/90"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt=""
                width={160}
                height={56}
                loading="lazy"
                decoding="async"
                className={`max-h-[56px] w-auto max-w-[156px] object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 ${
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
