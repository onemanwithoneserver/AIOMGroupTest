import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { assetUrl } from "../../components/data/siteData";
import { contactHeroData, type ContactHeroProps } from "./data";

export default function ContactHeroTablet({ onNavigate }: ContactHeroProps) {
  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="contact-hero"
      className="hero-surface relative overflow-hidden pt-28 pb-12"
    >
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
          <span className="text-[#1D4ED8] dark:text-sky-300">Contact Us</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <SupportAgentOutlinedIcon
            sx={{ fontSize: 16, color: "#1D4ED8" }}
            aria-hidden="true"
          />
          <span>{contactHeroData.badge}</span>
        </div>

        <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A] dark:text-white">
          {contactHeroData.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {contactHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
          {contactHeroData.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#contact-form"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#contact-form");
            }}
            className="liquid-glass-cta inline-flex min-h-[44px] items-center rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14px] font-semibold text-white"
          >
            {contactHeroData.primaryCta}
          </a>
          <a
            href="#locations-map"
            onClick={(e) => {
              e.preventDefault();
              scrollToAnchor("#locations-map");
            }}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {contactHeroData.secondaryCta}
          </a>
        </div>

        <div className="liquid-glass relative mt-7 overflow-hidden rounded-[8px] p-2.5">
          <div className="relative overflow-hidden rounded-[8px]">
            <img
              src={assetUrl(contactHeroData.image)}
              alt={contactHeroData.imageAlt}
              className="h-[240px] w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(11,37,69,0.86)_100%)]"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[8px] border border-white/20 bg-slate-950/60 p-3 text-white backdrop-blur-md">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[8px] bg-white p-0.5">
                <img
                  src={assetUrl(contactHeroData.trustIcon)}
                  alt="Trusted partnership"
                  className="h-full w-full rounded-[4px] object-cover"
                />
              </div>
              <div>
                <div className="font-display text-[14.5px] font-bold text-[#5EEAD4]">
                  {contactHeroData.slaBadge}
                </div>
                <p className="text-[12px] text-slate-200">
                  {contactHeroData.slaDetail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
