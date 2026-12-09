import { motion } from "motion/react";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { assetUrl } from "../../components/data/siteData";
import { ParallaxFrame } from "../../components/animations/LiquidPrimitives";
import { HoverArrow } from "../../components/ui/HoverArrow";
import {
  leadershipHeroData,
  leadershipHeroJumpLinks,
  type LeadershipHeroProps,
} from "./data";

export default function LeadershipHeroDesktop({
  onNavigate,
}: LeadershipHeroProps) {
  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="leadership-hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-12 h-80 w-80 rounded-full bg-[#38BDF8]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 bottom-0 h-80 w-80 rounded-full bg-[#2DD4BF]/16 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/about"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("about");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            About Us
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">Leadership</span>
        </nav>

        <div className="grid grid-cols-[1.08fr_0.92fr] items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <GroupsOutlinedIcon
                sx={{ fontSize: 16, color: "#1D4ED8" }}
                aria-hidden="true"
              />
              <span>{leadershipHeroData.badge}</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(42px,4.4vw,56px)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{leadershipHeroData.headlineLead}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {leadershipHeroData.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-[630px] text-[16px] leading-[1.72] text-[#334155] dark:text-slate-200">
              {leadershipHeroData.introPrimary}
            </p>
            <p className="mt-3 max-w-[630px] text-[15px] leading-[1.7] text-[#475569] dark:text-slate-300">
              {leadershipHeroData.introSecondary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
              >
                <span className="relative z-10">
                  {leadershipHeroData.primaryCta}
                </span>
                <HoverArrow size={17} className="relative z-10" />
              </motion.a>

              <a
                href="#our-team"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAnchor("#our-team");
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                <span>{leadershipHeroData.secondaryCta}</span>
              </a>
            </div>
          </motion.div>

          <ParallaxFrame offset={16}>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="liquid-glass relative overflow-hidden rounded-[8px] p-3"
            >
              <div className="relative overflow-hidden rounded-[8px]">
                <img
                  src={assetUrl(leadershipHeroData.image)}
                  alt={leadershipHeroData.imageAlt}
                  className="h-[360px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(11,37,69,0.82)_100%)]"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[8px] border border-white/20 bg-slate-950/55 px-4 py-3 text-white backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EEAD4]" />
                    <span className="text-[13px] font-semibold">
                      {leadershipHeroData.motto}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5EEAD4]">
                    AIOM Team
                  </span>
                </div>
              </div>
            </motion.div>
          </ParallaxFrame>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-[#CBD5E1]/60 pt-6 dark:border-slate-800">
          <span className="mr-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
            Explore:
          </span>
          {leadershipHeroJumpLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor(item.href);
              }}
              className="inline-flex min-h-[36px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/85 px-4 text-[13px] font-semibold text-[#1E3A8A] transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/45 hover:bg-white hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-300 dark:hover:border-sky-400/50"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
