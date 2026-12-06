import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl } from "../../components/data/siteData";
import {
  homeAboutHighlights,
  homeAboutOverview,
  type AboutSectionProps,
} from "./data";

export default function AboutTablet({ onNavigate }: AboutSectionProps) {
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
      className="relative overflow-hidden bg-[#F7FAFE] py-14 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#38BDF8]/16 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <ScrollReveal className="liquid-glass rounded-[10px] p-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <span
              className="h-2 w-2 rounded-full bg-[#1D4ED8]"
              aria-hidden="true"
            />
            <span>{homeAboutOverview.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {homeAboutOverview.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {homeAboutOverview.headlineAccent}
            </span>
          </h2>

          <p className="mt-3.5 text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
            {homeAboutOverview.summary}
          </p>

          <p className="mt-3 border-l-2 border-[#0D9488] pl-3 text-[13.5px] font-semibold italic text-[#0F766E] dark:text-teal-300">
            “{homeAboutOverview.visionQuote}”
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3.5">
            {homeAboutHighlights.map((item) => (
              <a
                key={item.id}
                href={`/${item.page}${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  openPage(item.page, item.hash);
                }}
                className="flex flex-col rounded-[8px] border border-[#CBD5E1]/70 bg-white/80 p-4 transition-colors hover:border-[#1D4ED8]/40 dark:border-slate-700/70 dark:bg-slate-900/65"
              >
                <div className="h-11 w-11 overflow-hidden rounded-[10px] border border-[#CBD5E1]/70 bg-white p-0.5 shadow-2xs">
                  <img
                    src={assetUrl(item.iconImg)}
                    alt={item.title}
                    width={40}
                    height={40}
                    className="h-full w-full rounded-[8px] object-cover"
                  />
                </div>
                <h3 className="mt-3 font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-[#475569] dark:text-slate-300">
                  {item.detail}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                openPage("about");
              }}
              className="liquid-glass-cta inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
            >
              <span>{homeAboutOverview.ctaLabel}</span>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>

            <div className="flex flex-wrap items-center gap-2">
              {homeAboutOverview.secondaryLinks.map((link) => (
                <a
                  key={link.label}
                  href={`/${link.page}${link.hash}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openPage(link.page, link.hash);
                  }}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/90 px-3.5 text-[12.5px] font-semibold text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
