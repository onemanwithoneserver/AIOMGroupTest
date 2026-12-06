import {
  handleServiceInquiry,
  serviceOfferings,
  ServiceOutlineIcon,
  servicesHeader,
} from "./data";

export default function ServicesMobile() {
  return (
    <section id="services" className="bg-white py-16 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full px-5">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{servicesHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {servicesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {servicesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {servicesHeader.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {serviceOfferings.map((service) => (
            <article
              key={service.id}
              className="flex flex-col rounded-[24px] border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div
                className="grid h-11 w-11 place-items-center rounded-2xl border border-[#E1E9F5]/80 dark:border-slate-700/70"
                style={{ backgroundColor: service.bgTint }}
              >
                <ServiceOutlineIcon icon={service.icon} color={service.color} />
              </div>

              <h3 className="mt-4 font-display text-[18px] font-semibold text-[#111827] dark:text-[var(--text)]">
                {service.title}
              </h3>

              <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                {service.desc}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[#E1E9F5] pt-3.5 text-[13.5px] font-medium text-[#111827] dark:border-slate-800 dark:text-slate-200">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <a
                  href={service.link}
                  onClick={(e) => handleServiceInquiry(e, service.title)}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-bold text-[#1D4ED8] dark:text-sky-400"
                >
                  <span>Get the Service</span>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
