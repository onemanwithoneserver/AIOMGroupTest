import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { contactHeroData, type ContactHeroProps } from "./data";
import ContactHeroGlobe from "./ContactHeroGlobe";

export default function ContactHeroMobile({ onNavigate }: ContactHeroProps) {

  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="contact-hero"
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
          <span className="text-[#1D4ED8] dark:text-sky-300">Contact Us</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
          <SupportAgentOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
          <span>{contactHeroData.badge}</span>
        </div>

        <h1 className="mt-3.5 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          <span className="block">{contactHeroData.headlineLead}</span>
          <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {contactHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {contactHeroData.subtitle}
        </p>

        <div className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0F766E] dark:text-teal-300">
          <VerifiedOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
          <span>{contactHeroData.slaNote}</span>
        </div>

        <div className="mt-4 flex justify-center">
          <ContactHeroGlobe />
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <a
            href="#contact-form"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#contact-form");
            }}
            className="liquid-glass-cta inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-5 text-[14px] font-semibold text-white"
          >
            <span>{contactHeroData.primaryCta}</span>
            <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden="true" />
          </a>
          <a
            href="#locations-map"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#locations-map");
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] shadow-xs dark:bg-slate-800 dark:text-slate-100"
          >
            {contactHeroData.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
