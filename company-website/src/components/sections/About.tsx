import { motion } from "motion/react";
import ScrollReveal from "../animations/ScrollReveal";
import { aboutData, aboutPillars, type AboutPillar } from "../../data/siteData";

function PillarIcon({
  icon,
  color,
}: {
  icon: AboutPillar["icon"];
  color: string;
}) {
  if (icon === "spark") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        <path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5" />
      </svg>
    );
  }
  if (icon === "eye") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 21V4" />
      <path d="M5 5h12l-2.2 4L17 13H5" />
    </svg>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        {/* Top Row: Two columns on desktop, stacked on mobile */}
        <ScrollReveal className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <span
                className="h-2 w-2 rounded-full bg-[#1D4ED8]"
                aria-hidden="true"
              />
              <span>{aboutData.badge}</span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(40px,4.6vw,64px)] font-bold leading-[1.06] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
              <span className="block">{aboutData.headlineLead}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {aboutData.headlineAccent}
              </span>
            </h2>
          </div>

          <div className="space-y-5 lg:pt-2">
            <p className="text-[16px] leading-[1.7] text-[#4B5563] dark:text-[var(--text-muted)]">
              {aboutData.paragraph1}
            </p>
            <p className="text-[16px] leading-[1.7] text-[#4B5563] dark:text-[var(--text-muted)]">
              {aboutData.paragraph2}
            </p>
            <div>
              <a
                href={aboutData.linkHref}
                className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#1D4ED8] transition-colors hover:text-[#0F766E] dark:text-sky-400"
              >
                <span>{aboutData.linkLabel}</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Thin Horizontal Divider + Three Open Columns */}
        <div className="mt-14 border-t border-[#E1E9F5] pt-12 dark:border-slate-800">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#E1E9F5] dark:md:divide-slate-800">
            {aboutPillars.map((pillar, idx) => (
              <ScrollReveal key={pillar.id} delay={idx * 0.08}>
                <div
                  className={`${
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                        ? "md:px-8"
                        : "md:pl-8"
                  }`}
                >
                  <div
                    className="grid h-12 w-12 place-items-center rounded-full border"
                    style={{
                      backgroundColor: pillar.bgTint,
                      borderColor: pillar.borderTint,
                    }}
                  >
                    <PillarIcon icon={pillar.icon} color={pillar.color} />
                  </div>
                  <h3 className="mt-5 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
                    {pillar.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Bottom Pale Blue Rounded Security Standards Strip */}
        <ScrollReveal delay={0.12}>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-[#E1E9F5] bg-[#F4F8FD] px-6 py-5 sm:px-8 md:flex-row md:items-center dark:border-slate-800 dark:bg-slate-900/75"
          >
            <div className="flex items-start gap-4 sm:items-center">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#E1E9F5] bg-white dark:border-slate-700 dark:bg-slate-800">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
                  <path d="M9.5 12l1.8 1.8 3.7-3.8" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
                  {aboutData.securityTitle}
                </h3>
                <p className="mt-0.5 text-[14.5px] text-[#4B5563] dark:text-[var(--text-muted)]">
                  {aboutData.securityDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {aboutData.securityTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-[#E1E9F5] bg-white px-4 text-[13px] font-semibold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
