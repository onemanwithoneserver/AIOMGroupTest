import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import { assetUrl } from "../../components/data/siteData";
import { aboutHeroData, type AboutHeroProps } from "./data";

export default function AboutHeroMobile({ onNavigate }: AboutHeroProps) {
  return (
    <section
      id="about-hero"
      className="hero-surface relative overflow-hidden pt-24 pb-10"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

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
          <span className="text-[#1D4ED8] dark:text-sky-300">About Us</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
          <BusinessOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
          <span>{aboutHeroData.badge}</span>
        </div>

        <h1 className="mt-3.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {aboutHeroData.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {aboutHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {aboutHeroData.introPrimary}
        </p>

        <div className="mt-5">
          <img
            src={assetUrl(aboutHeroData.image)}
            alt={aboutHeroData.imageAlt}
            className="h-[220px] w-full rounded-tl-[36px] rounded-tr-[14px] rounded-br-[36px] rounded-bl-[14px] object-cover object-center shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)]"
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
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] shadow-xs dark:bg-slate-800 dark:text-slate-100"
          >
            {aboutHeroData.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
