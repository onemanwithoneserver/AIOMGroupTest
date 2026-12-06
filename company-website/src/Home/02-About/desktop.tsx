import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl } from "../../components/data/siteData";
import {
  homeAboutHighlights,
  homeAboutOverview,
  type AboutSectionProps,
} from "./data";

export default function AboutDesktop({ onNavigate }: AboutSectionProps) {
  function openPage(
    targetPage: "about" | "contact" | "home",
    hash?: string
  ) {
    if (onNavigate) {
      onNavigate(targetPage, hash);
    }
  }

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7FAFE] py-16 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#38BDF8]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#2DD4BF]/14 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="liquid-glass rounded-[10px] p-9">
          <div className="grid grid-cols-[1.12fr_0.88fr] items-center gap-10">
            {/* Left: Concise Company Overview */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
                <span
                  className="h-2 w-2 rounded-full bg-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>{homeAboutOverview.badge}</span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
                {homeAboutOverview.headlineLead}{" "}
                <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                  {homeAboutOverview.headlineAccent}
                </span>
              </h2>

              <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
                {homeAboutOverview.summary}
              </p>

              <p className="mt-3 border-l-2 border-[#0D9488] pl-3.5 text-[13.5px] font-semibold italic text-[#0F766E] dark:text-teal-300">
                “{homeAboutOverview.visionQuote}”
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <motion.a
                  href="/about"
                  whileHover={{ scale: 1.025, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  onClick={(e) => {
                    e.preventDefault();
                    openPage("about");
                  }}
                  className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
                >
                  <span className="relative z-10">
                    {homeAboutOverview.ctaLabel}
                  </span>
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </motion.a>

                <div className="flex flex-wrap items-center gap-2">
                  {homeAboutOverview.secondaryLinks.map((link) => (
                    <a
                      key={link.label}
                      href={`/${link.page}${link.hash}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openPage(link.page, link.hash);
                      }}
                      className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/85 px-3.5 text-[12.5px] font-semibold text-[#1E3A8A] transition-colors hover:border-[#1D4ED8]/45 hover:bg-white hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-300 dark:hover:border-sky-400/50"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: 3 Compact Essential Highlights */}
            <div className="flex flex-col gap-3.5">
              {homeAboutHighlights.map((item) => (
                <motion.a
                  key={item.id}
                  href={`/${item.page}${item.hash}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openPage(item.page, item.hash);
                  }}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="group flex items-center gap-4 rounded-[8px] border border-[#CBD5E1]/70 bg-white/80 p-4 shadow-2xs transition-colors hover:border-[#1D4ED8]/40 hover:bg-white dark:border-slate-700/70 dark:bg-slate-900/65 dark:hover:border-sky-400/40"
                >
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-[#CBD5E1]/70 bg-white p-0.5 shadow-2xs">
                    <img
                      src={assetUrl(item.iconImg)}
                      alt={item.title}
                      width={44}
                      height={44}
                      className="h-full w-full rounded-[8px] object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[16px] font-bold tracking-[-0.015em] text-[#0F172A] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-[#475569] dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-[#64748B] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#1D4ED8] dark:text-slate-400 dark:group-hover:text-sky-400"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
