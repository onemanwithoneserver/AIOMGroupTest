import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import { aboutData, aboutPillars } from "./data";

export default function AboutTablet() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7FAFE] py-16 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#38BDF8]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <ScrollReveal className="liquid-glass space-y-5 rounded-[8px] p-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
              <span>{aboutData.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[38px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {aboutData.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {aboutData.headlineAccent}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <p className="text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
              {aboutData.paragraph1}
            </p>
            <p className="text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
              {aboutData.paragraph2}
            </p>
          </div>

          <div>
            <a
              href={aboutData.linkHref}
              className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-bold text-[#1D4ED8] dark:text-sky-400"
            >
              <span>{aboutData.linkLabel}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid grid-cols-3 gap-5">
          {aboutPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="group liquid-glass flex flex-col rounded-[8px] p-6"
            >
              <Icon3D name={pillar.icon} size={42} />
              <h3 className="mt-4 font-display text-[17.5px] font-bold text-[#0F172A] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#334155] dark:text-slate-200">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="group liquid-glass mt-6 flex flex-col gap-4 rounded-[8px] p-6">
          <div className="flex items-center gap-4">
            <Icon3D name="shield" size={42} />
            <div>
              <h3 className="font-display text-[16.5px] font-bold text-[#0F172A] dark:text-white">
                {aboutData.securityTitle}
              </h3>
              <p className="mt-0.5 text-[14px] text-[#334155] dark:text-slate-200">
                {aboutData.securityDesc}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {aboutData.securityTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/95 px-4 text-[13px] font-bold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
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
