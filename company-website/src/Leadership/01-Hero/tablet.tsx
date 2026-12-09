import { motion } from "motion/react";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { assetUrl } from "../../components/data/siteData";
import {
  leadershipHeroData,
  leadershipHeroJumpLinks,
  type LeadershipHeroProps,
} from "./data";

export default function LeadershipHeroTablet({
  onNavigate,
}: LeadershipHeroProps) {
  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="leadership-hero"
      className="hero-surface relative overflow-hidden pt-28 pb-14"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="hover:text-[#1D4ED8]"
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
            className="hover:text-[#1D4ED8]"
          >
            About Us
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">Leadership</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <GroupsOutlinedIcon
              sx={{ fontSize: 16, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{leadershipHeroData.badge}</span>
          </div>

          <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {leadershipHeroData.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {leadershipHeroData.headlineAccent}
            </span>
          </h1>

          <p className="mt-4 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
            {leadershipHeroData.introPrimary}
          </p>
          <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#475569] dark:text-slate-300">
            {leadershipHeroData.introSecondary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              className="liquid-glass-cta inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14px] font-semibold text-white"
            >
              <span>{leadershipHeroData.primaryCta}</span>
            </a>
            <a
              href="#our-team"
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor("#our-team");
              }}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {leadershipHeroData.secondaryCta}
            </a>
          </div>
        </motion.div>

        <div className="liquid-glass relative mt-8 overflow-hidden rounded-[8px] p-2.5">
          <div className="relative overflow-hidden rounded-[8px]">
            <img
              src={assetUrl(leadershipHeroData.image)}
              alt={leadershipHeroData.imageAlt}
              className="h-[280px] w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(11,37,69,0.82)_100%)]"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-[8px] border border-white/20 bg-slate-950/55 px-4 py-2.5 text-white backdrop-blur-md">
              <span className="text-[13px] font-semibold">
                {leadershipHeroData.motto}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5EEAD4]">
                AIOM Team
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {leadershipHeroJumpLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor(item.href);
              }}
              className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/85 px-3.5 text-[12.5px] font-semibold text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
