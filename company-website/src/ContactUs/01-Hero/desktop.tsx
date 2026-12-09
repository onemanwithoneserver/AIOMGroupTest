import { motion } from "motion/react";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { assetUrl } from "../../components/data/siteData";
import { ParallaxFrame } from "../../components/animations/LiquidPrimitives";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { contactHeroData, type ContactHeroProps } from "./data";

export default function ContactHeroDesktop({ onNavigate }: ContactHeroProps) {
  function scrollToAnchor(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="contact-hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-12 h-80 w-80 rounded-full bg-[#38BDF8]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-0 h-72 w-72 rounded-full bg-[#2DD4BF]/16 blur-3xl"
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
          <span className="text-[#1D4ED8] dark:text-sky-300">Contact Us</span>
        </nav>

        <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <SupportAgentOutlinedIcon
                sx={{ fontSize: 16, color: "#1D4ED8" }}
                aria-hidden="true"
              />
              <span>{contactHeroData.badge}</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(40px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {contactHeroData.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {contactHeroData.headlineAccent}
              </span>
            </h1>

            <p className="mt-4 max-w-[630px] text-[16px] leading-[1.7] text-[#334155] dark:text-slate-200">
              {contactHeroData.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#contact-form"
                whileHover={{ scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAnchor("#contact-form");
                }}
                className="shimmer-btn liquid-glass-cta group relative inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
              >
                <span className="relative z-10">{contactHeroData.primaryCta}</span>
                <HoverArrow size={17} className="relative z-10" />
              </motion.a>

              <a
                href="#locations-map"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAnchor("#locations-map");
                }}
                className="inline-flex min-h-[46px] items-center rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                {contactHeroData.secondaryCta}
              </a>
            </div>
          </motion.div>          <ParallaxFrame offset={16}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08, ease: "easeOut" }}
              className="liquid-glass relative overflow-hidden rounded-[8px] p-3"
            >
              <div className="relative overflow-hidden rounded-[8px]">
                <img
                  src={assetUrl(contactHeroData.image)}
                  alt={contactHeroData.imageAlt}
                  className="h-[320px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(11,37,69,0.88)_100%)]"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3.5 rounded-[8px] border border-white/20 bg-slate-950/60 p-3.5 text-white backdrop-blur-md">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[8px] border border-white/25 bg-white p-0.5">
                    <img
                      src={assetUrl(contactHeroData.trustIcon)}
                      alt="Trusted partnership"
                      className="h-full w-full rounded-[4px] object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-[15px] font-bold text-[#5EEAD4]">
                      {contactHeroData.slaBadge}
                    </div>
                    <p className="truncate text-[12.5px] text-slate-200">
                      {contactHeroData.slaDetail}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </ParallaxFrame>
        </div>
      </div>
    </section>
  );
}
