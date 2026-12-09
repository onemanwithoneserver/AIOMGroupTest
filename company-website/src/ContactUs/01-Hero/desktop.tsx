import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { contactHeroData, type ContactHeroProps } from "./data";
import ContactHeroGlobe from "./ContactHeroGlobe";

export default function ContactHeroDesktop({ onNavigate }: ContactHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".contact-hero-stagger", {
        autoAlpha: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top bottom",
          end: "bottom top",
          toggleActions: "play reset play reset",
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  function scrollToAnchor(href: string) {
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      ref={heroRef}
      id="contact-hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className="contact-hero-stagger mb-6 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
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

        <div className="grid grid-cols-[1.06fr_0.94fr] items-center gap-12 xl:gap-16">
          <div>
            <div className="contact-hero-stagger inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
              <SupportAgentOutlinedIcon
                sx={{ fontSize: 15 }}
                aria-hidden="true"
              />
              <span>{contactHeroData.badge}</span>
            </div>

            <h1 className="contact-hero-stagger mt-5 font-display text-[clamp(42px,4.4vw,58px)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{contactHeroData.headlineLead}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {contactHeroData.headlineAccent}
              </span>
            </h1>

            <p className="contact-hero-stagger mt-5 max-w-[580px] text-[16px] leading-[1.7] text-[#334155] dark:text-slate-200">
              {contactHeroData.subtitle}
            </p>

            <div className="contact-hero-stagger mt-3.5 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0F766E] dark:text-teal-300">
              <VerifiedOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
              <span>{contactHeroData.slaNote}</span>
            </div>

            <div className="contact-hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#contact-form"
                whileHover={reducedMotion ? undefined : { scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAnchor("#contact-form");
                }}
                className="liquid-glass-cta group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14.5px] font-semibold text-white"
              >
                <span>{contactHeroData.primaryCta}</span>
                <ArrowForwardIcon
                  sx={{ fontSize: 17 }}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <a
                href="#locations-map"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAnchor("#locations-map");
                }}
                className="inline-flex min-h-[46px] items-center rounded-full bg-white/85 px-5 text-[14.5px] font-semibold text-[#0F172A] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.18)] transition-all hover:-translate-y-0.5 hover:text-[#1D4ED8] dark:bg-slate-800/85 dark:text-slate-100 dark:hover:text-sky-300"
              >
                {contactHeroData.secondaryCta}
              </a>
            </div>

            <div className="contact-hero-stagger mt-9 grid max-w-[580px] grid-cols-3 gap-5">
              {contactHeroData.directLines.map((line) => (
                <a
                  key={line.label}
                  href={line.href}
                  className="group block"
                >
                  <div className="text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#64748B] dark:text-slate-400">
                    {line.label}
                  </div>
                  <div className="mt-1 text-[13.5px] font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-sky-300">
                    {line.value}
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-hero-stagger flex items-center justify-center">
            <ContactHeroGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
