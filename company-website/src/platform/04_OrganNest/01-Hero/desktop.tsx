import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { ensureGsapRegistered, gsap } from "../../../components/lib/gsap";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { OrganNestIcon } from "../shared";
import { organNestHeroData, type OrganNestSectionProps } from "./data";
import OrganNestHeroVisual from "./OrganNestHeroVisual";

export default function OrganNestHeroDesktop({
  onNavigate,
}: OrganNestSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".organnest-hero-stagger", {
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

  function scrollToMarketplace() {
    document
      .getElementById("organnest-ecosystem")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      ref={heroRef}
      id="organnest-hero"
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
        className="pointer-events-none absolute right-8 bottom-0 h-80 w-80 rounded-full bg-[#2DD4BF]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className="organnest-hero-stagger mb-4 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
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
            href="/#products"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home", "#products");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Platforms
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">OrganNest</span>
        </nav>

        <div className="grid grid-cols-[1.02fr_0.98fr] items-center gap-10 xl:gap-14">
          <div className="self-start pt-2">
            <div className="organnest-hero-stagger inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 py-1 pr-4 pl-1.5 text-[12px] font-bold tracking-[0.1em] text-[#0F172A] uppercase shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0F766E] text-white">
                <OrganNestIcon name="eco" size={14} />
              </span>
              <span>{organNestHeroData.eyebrow}</span>
            </div>

            <h1 className="organnest-hero-stagger mt-5 font-display text-[clamp(42px,4.4vw,58px)] leading-[1.05] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              <span className="block">{organNestHeroData.headlineTop}</span>
              <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {organNestHeroData.headlineAccent}
              </span>
            </h1>

            <p className="organnest-hero-stagger mt-4 max-w-[560px] text-[18px] leading-[1.65] text-[#334155] dark:text-slate-200">
              {organNestHeroData.subtitle}
            </p>

            <div className="organnest-hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={scrollToMarketplace}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#0F766E] px-6 font-display text-[14.5px] font-bold text-white shadow-md transition-colors hover:bg-[#0B5D56]"
              >
                <span>{organNestHeroData.primaryCta}</span>
                <HoverArrow size={15} />
              </motion.button>

              <motion.a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 font-display text-[14.5px] font-bold text-[#0F172A] shadow-2xs transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <span>{organNestHeroData.secondaryCta}</span>
                <HoverArrow size={15} />
              </motion.a>
            </div>

            <div className="organnest-hero-stagger mt-7 flex flex-wrap items-center gap-3">
              {organNestHeroData.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white/85 px-3.5 py-1.5 text-[12px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
                    <OrganNestIcon name="check" size={11} />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="organnest-hero-stagger">
            <OrganNestHeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
