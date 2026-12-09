import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import { assetUrl } from "../../components/data/siteData";
import { aboutHeroData, type AboutHeroProps } from "./data";

export default function AboutHeroTablet({ onNavigate }: AboutHeroProps) {
  return (
    <section
      id="about-hero"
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
          <span className="text-[#1D4ED8] dark:text-sky-300">About Us</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
          <BusinessOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
          <span>{aboutHeroData.badge}</span>
        </div>

        <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A] dark:text-white">
          {aboutHeroData.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {aboutHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-4 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
          {aboutHeroData.introPrimary}
        </p>
        <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#475569] dark:text-slate-300">
          {aboutHeroData.introSecondary}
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
            <span>{aboutHeroData.primaryCta}</span>
            <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden="true" />
          </a>
          <a
            href="/leadership"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("leadership");
            }}
            className="inline-flex min-h-[44px] items-center rounded-full bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] shadow-xs dark:bg-slate-800 dark:text-slate-100"
          >
            {aboutHeroData.secondaryCta}
          </a>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-4">
          {aboutHeroData.hubs.map((hub) => (
            <div key={hub.city}>
              <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                {hub.city}
              </div>
              <div className="text-[12px] text-[#475569] dark:text-slate-400">
                {hub.role}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <img
            src={assetUrl(aboutHeroData.image)}
            alt={aboutHeroData.imageAlt}
            className="h-[320px] w-full rounded-tl-[48px] rounded-tr-[16px] rounded-br-[48px] rounded-bl-[16px] object-cover object-center shadow-[0_24px_50px_-16px_rgba(15,23,42,0.24)]"
          />
        </div>
      </div>
    </section>
  );
}
