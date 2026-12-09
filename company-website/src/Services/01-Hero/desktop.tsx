import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import { servicesHeroData, type ServicesHeroProps } from "./data";

export default function ServicesHeroDesktop({ onNavigate }: ServicesHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const selectedServiceId = useAppStore((s) => s.selectedServiceId);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      ensureGsapRegistered();
      gsap.from(".svc-hero-stagger", {
        autoAlpha: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  function jumpToService(id: ServiceId) {
    setSelectedServiceId(id);
    document
      .getElementById(`service-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      ref={heroRef}
      id="services-hero"
      className="relative overflow-hidden bg-[linear-gradient(155deg,#050D1E_0%,#0B2545_58%,#081C38_100%)] pt-28 pb-16 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        
        <nav
          aria-label="Breadcrumb"
          className="svc-hero-stagger mb-8 flex items-center gap-2 text-[12.5px] font-medium text-slate-400"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="transition-colors hover:text-white"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#5EEAD4]">Services</span>
        </nav>

        <div className="grid grid-cols-12 items-start gap-12">
          
          <div className="col-span-6 pt-2">
            <p className="svc-hero-stagger text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
              {servicesHeroData.eyebrow}
            </p>

            <h1 className="svc-hero-stagger mt-4 font-display text-[clamp(44px,4.5vw,60px)] font-bold leading-[1.03] tracking-[-0.025em] text-white">
              <span className="block">{servicesHeroData.headlineTop}</span>
              <span className="block text-[#5EEAD4]">
                {servicesHeroData.headlineAccent}
              </span>
            </h1>

            <p className="svc-hero-stagger mt-5 max-w-[480px] text-[16px] leading-[1.7] text-slate-300">
              {servicesHeroData.subtitle}
            </p>

            <div className="svc-hero-stagger mt-8">
              <motion.a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="shimmer-btn group relative inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-[8px] bg-[#1D4ED8] px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                <span className="relative z-10">
                  {servicesHeroData.primaryCta}
                </span>
                <ArrowForwardIcon
                  sx={{ fontSize: 16 }}
                  className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </div>

          
          <div className="svc-hero-stagger col-span-6">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {serviceCatalog.map((service) => {
                const isSelected = selectedServiceId === service.id;
                return (
                  <motion.button
                    key={service.id}
                    type="button"
                    onClick={() => jumpToService(service.id)}
                    whileHover={reducedMotion ? undefined : { x: 6 }}
                    transition={{ type: "spring", stiffness: 360, damping: 26 }}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 px-2 text-left transition-colors ${
                      isSelected ? "bg-white/[0.06]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="font-display text-[13px] font-bold tabular-nums"
                        style={{ color: service.accentLight }}
                      >
                        {service.indexLabel}
                      </span>
                      <span className="font-display text-[16px] font-semibold text-white transition-colors group-hover:text-[#5EEAD4]">
                        {service.title}
                      </span>
                    </div>

                    <ArrowForwardIcon
                      sx={{ fontSize: 17 }}
                      className="text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#5EEAD4]"
                      aria-hidden="true"
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
