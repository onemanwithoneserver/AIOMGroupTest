import { Icon3D } from "../../components/ui/Icon3D";
import { aboutData, aboutPillars } from "./data";

export default function AboutMobile() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7FAFE] py-14 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="liquid-glass rounded-[8px] p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{aboutData.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {aboutData.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {aboutData.headlineAccent}
            </span>
          </h2>

          <div className="mt-4 space-y-3">
            <p className="text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
              {aboutData.paragraph1}
            </p>
            <p className="text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
              {aboutData.paragraph2}
            </p>
          </div>

          <div className="mt-3">
            <a
              href={aboutData.linkHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-bold text-[#1D4ED8] dark:text-sky-400"
            >
              <span>{aboutData.linkLabel}</span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {aboutPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="group liquid-glass rounded-[8px] p-5"
            >
              <Icon3D name={pillar.icon} size={40} />
              <h3 className="mt-3.5 font-display text-[17.5px] font-bold text-[#0F172A] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-[#334155] dark:text-slate-200">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="group liquid-glass mt-5 rounded-[8px] p-5">
          <div className="flex items-start gap-3.5">
            <Icon3D name="shield" size={40} />
            <div>
              <h3 className="font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                {aboutData.securityTitle}
              </h3>
              <p className="mt-1 text-[13.5px] leading-snug text-[#334155] dark:text-slate-200">
                {aboutData.securityDesc}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {aboutData.securityTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/95 px-3.5 text-[12.5px] font-bold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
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
