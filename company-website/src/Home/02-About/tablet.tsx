import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import { aboutData, aboutPillars } from "./data";

export default function AboutTablet() {
  return (
    <section id="about" className="bg-white py-20 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[900px] px-8">
        <ScrollReveal className="space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
              <span>{aboutData.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[44px] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
              <span className="block">{aboutData.headlineLead}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {aboutData.headlineAccent}
              </span>
            </h2>
          </div>

          <p className="text-[16px] leading-[1.7] text-[#4B5563] dark:text-[var(--text-muted)]">
            {aboutData.paragraph1}
          </p>
          <p className="text-[16px] leading-[1.7] text-[#4B5563] dark:text-[var(--text-muted)]">
            {aboutData.paragraph2}
          </p>
          <div>
            <a
              href={aboutData.linkHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#1D4ED8] dark:text-sky-400"
            >
              <span>{aboutData.linkLabel}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-3 divide-x divide-[#E1E9F5] border-t border-[#E1E9F5] pt-10 dark:divide-slate-800 dark:border-slate-800">
          {aboutPillars.map((pillar, idx) => (
            <div key={pillar.id} className={idx === 0 ? "group pr-5" : idx === 1 ? "group px-5" : "group pl-5"}>
              <Icon3D name={pillar.icon} size={30} />
              <h3 className="mt-4 font-display text-[18px] font-semibold text-[#111827] dark:text-[var(--text)]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="liquid-glass mt-10 flex flex-col gap-4 rounded-[8px] p-6">
          <div className="flex items-center gap-4">
            <Icon3D name="shield" size={30} />
            <div>
              <h3 className="font-display text-[16.5px] font-semibold text-[#111827] dark:text-[var(--text)]">
                {aboutData.securityTitle}
              </h3>
              <p className="mt-0.5 text-[14px] text-[#4B5563] dark:text-[var(--text-muted)]">
                {aboutData.securityDesc}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {aboutData.securityTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#E1E9F5] bg-white px-4 text-[13px] font-semibold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
