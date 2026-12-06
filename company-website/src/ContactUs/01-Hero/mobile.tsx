import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { assetUrl } from "../../components/data/siteData";
import { contactHeroData, type ContactHeroProps } from "./data";

export default function ContactHeroMobile({ onNavigate }: ContactHeroProps) {
  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="contact-hero"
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
          <span className="text-[#1D4ED8] dark:text-sky-300">Contact Us</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <SupportAgentOutlinedIcon
            sx={{ fontSize: 15, color: "#1D4ED8" }}
            aria-hidden="true"
          />
          <span>{contactHeroData.badge}</span>
        </div>

        <h1 className="mt-3.5 font-display text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {contactHeroData.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {contactHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {contactHeroData.subtitle}
        </p>

        <div className="liquid-glass mt-5 overflow-hidden rounded-[8px] p-2">
          <img
            src={assetUrl(contactHeroData.image)}
            alt={contactHeroData.imageAlt}
            className="h-[190px] w-full rounded-[8px] object-cover object-center"
          />
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <a
            href="#contact-form"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#contact-form");
            }}
            className="liquid-glass-cta inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-5 text-[14px] font-semibold text-white"
          >
            {contactHeroData.primaryCta}
          </a>
          <a
            href="#locations-map"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#locations-map");
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {contactHeroData.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
