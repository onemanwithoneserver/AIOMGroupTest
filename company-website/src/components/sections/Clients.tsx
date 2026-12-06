import { assetUrl, clientLogos } from "../../data/siteData";

export default function Clients() {
  const row = [...clientLogos, ...clientLogos];

  return (
    <section
      aria-label="Our Clients"
      className="border-y border-[var(--border)] bg-[var(--bg-subtle)] py-8"
    >
      <div className="mx-auto mb-5 max-w-7xl px-5 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Trusted by 30+ Enterprises, Hospitals &amp; Government Institutions
        </p>
      </div>

      <div className="marquee-container relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-subtle)] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-subtle)] to-transparent sm:w-28"
          aria-hidden="true"
        />

        <div className="marquee-track items-center gap-5 px-4">
          {row.map((client, idx) => (
            <div
              key={`${client.file}-${idx}`}
              aria-hidden={idx >= clientLogos.length}
              title={client.name}
              className={`group flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] px-5 py-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]/40 hover:shadow-[var(--shadow-md)] ${
                client.darkBg
                  ? "bg-[#0d3b66]"
                  : "bg-[var(--surface)]/80 backdrop-blur-sm"
              }`}
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt={client.name}
                width={140}
                height={52}
                loading="lazy"
                decoding="async"
                className="max-h-12 w-auto max-w-[132px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
