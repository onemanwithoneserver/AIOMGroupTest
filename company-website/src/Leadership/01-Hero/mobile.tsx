import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { assetUrl } from "../../components/data/siteData";
import {
  leadershipHeroData,
  leadershipHeroJumpLinks,
  type LeadershipHeroProps,
} from "./data";

export default function LeadershipHeroMobile({
  onNavigate,
}: LeadershipHeroProps) {
  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="leadership-hero"
      className="hero-surface relative overflow-hidden pt-24 pb-10"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[12.5px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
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
          >
            About Us
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">Leadership</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <GroupsOutlinedIcon
            sx={{ fontSize: 15, color: "#1D4ED8" }}
            aria-hidden="true"
          />
          <span>{leadershipHeroData.badge}</span>
        </div>

        <h1 className="mt-3.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {leadershipHeroData.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {leadershipHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {leadershipHeroData.introPrimary}
        </p>
        <p className="mt-2 text-[14px] leading-[1.65] text-[#475569] dark:text-slate-300">
          {leadershipHeroData.introSecondary}
        </p>

        <div className="liquid-glass mt-5 overflow-hidden rounded-[8px] p-2">
          <img
            src={assetUrl(leadershipHeroData.image)}
            alt={leadershipHeroData.imageAlt}
            className="h-[200px] w-full rounded-[8px] object-cover object-center"
          />
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="liquid-glass-cta inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-5 text-[14px] font-semibold text-white"
          >
            <span>{leadershipHeroData.primaryCta}</span>
          </a>
          <a
            href="#our-team"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#our-team");
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {leadershipHeroData.secondaryCta}
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {leadershipHeroJumpLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor(item.href);
              }}
              className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-white/90 px-3 text-[12px] font-semibold text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
