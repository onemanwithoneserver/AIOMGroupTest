import { useEffect, useState } from "react";
import { motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { assetUrl } from "../../components/data/siteData";
import { Icon3D } from "../../components/ui/Icon3D";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import ServiceVisualStage from "../components/ServiceVisualStage";
import type { ServiceShowcaseProps } from "./data";

export default function ServiceShowcaseDesktop({
  onNavigate,
}: ServiceShowcaseProps) {
  const reducedMotion = useReducedMotion();
  const selectedServiceId = useAppStore((s) => s.selectedServiceId);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);
  const [scrolledId, setScrolledId] = useState<ServiceId | null>(null);
  const inViewId = scrolledId ?? selectedServiceId;

  useEffect(() => {
    const els = serviceCatalog
      .map((s) => document.getElementById(`service-${s.id}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id.replace(/^service-/, "") as
          | ServiceId
          | undefined;
        if (topId) setScrolledId(topId);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function scrollToDiscipline(id: ServiceId) {
    setSelectedServiceId(id);
    setScrolledId(id);
    document
      .getElementById(`service-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div id="service-showcase" className="relative">
      {/* Single Clean Sticky Services Header Bar */}
      <div className="sticky top-0 z-40 border-y border-[#E1E9F5]/90 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/92">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-3 px-[clamp(20px,3.5vw,48px)] py-2.5">
          <a
            href="#home"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            aria-label="AIOM Group Home"
            className="hidden shrink-0 items-center gap-1 rounded-full pr-2 xl:inline-flex"
          >
            <img
              src={assetUrl("/Logo.png")}
              alt="AIOM Logo"
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
            />
            <span className="font-display text-[15px] font-black tracking-[0.04em] text-[#0F172A] dark:text-white">
              IOM
            </span>
          </a>

          <div className="flex flex-1 items-center justify-between gap-1 overflow-x-auto">
            {serviceCatalog.map((svc) => {
              const isActive = inViewId === svc.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => scrollToDiscipline(svc.id)}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-colors ${
                    isActive
                      ? "text-[#0F172A] dark:text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stickyServicePillDesktop"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      style={{
                        borderColor: `${svc.color}65`,
                        backgroundColor: `${svc.color}12`,
                      }}
                      className="absolute inset-0 rounded-full border"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className="relative z-10 h-2 w-2 rounded-full"
                    style={{ backgroundColor: svc.color }}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    {svc.indexLabel} · {svc.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[#1D4ED8] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1E40AF] xl:inline-flex"
          >
            <span>Book a Demo</span>
            <HoverArrow size={14} />
          </a>
        </div>
      </div>

      {/* 8 Separate Full-Width Ultra-Luxury Discipline Sections */}
      {serviceCatalog.map((service, idx) => {
        const isDark = idx % 2 === 1;
        const visualOnLeft = idx % 2 === 0;
        const nextService = serviceCatalog[idx + 1];
        const isFocused = selectedServiceId === service.id;

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[60px] overflow-hidden py-24 ${
              isDark
                ? "border-y border-white/10 bg-[linear-gradient(155deg,#050D1E_0%,#0A1931_52%,#071526_100%)] text-white"
                : "bg-white text-[#0F172A] dark:bg-[var(--bg)] dark:text-white"
            }`}
          >
            {/* Subtle Architectural Grid Backdrop */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${
                isDark ? "opacity-25" : "hero-grid opacity-55"
              }`}
              style={
                isDark
                  ? {
                      backgroundImage:
                        "linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
                      backgroundSize: "44px 44px",
                    }
                  : undefined
              }
            />

            {/* Animated Focus Sweep Line When Arriving From Get The Service */}
            <motion.div
              key={`${service.id}-beam-${isFocused ? "on" : "off"}`}
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: service.color,
                transformOrigin: "left",
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-85"
            />

            <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
              <div className="grid grid-cols-12 items-center gap-12">
                {/* 3D Luxury Visual Showcase Stage */}
                <motion.div
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: visualOnLeft ? -28 : 28, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`col-span-5 ${visualOnLeft ? "order-1" : "order-2"}`}
                >
                  <ServiceVisualStage service={service} darkSurface={isDark} />
                </motion.div>

                {/* Rich Engineering Narrative, Capabilities & Deliverables */}
                <motion.div
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: visualOnLeft ? 28 : -28, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`col-span-7 ${visualOnLeft ? "order-2" : "order-1"}`}
                >
                  {/* Header Badge Row */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <Icon3D
                      name={service.icon}
                      size={46}
                      bgGradient={service.color}
                      flat
                    />
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className="font-display text-[13px] font-black tracking-[0.14em]"
                          style={{
                            color: isDark ? service.accentLight : service.color,
                          }}
                        >
                          DISCIPLINE {service.indexLabel}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            isDark
                              ? "border-white/15 bg-white/8 text-slate-200"
                              : "border-[#DCE6F5] bg-[#F7FAFE] text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {service.engagementModel}
                        </span>
                      </div>
                      <h2
                        className={`mt-1 font-display text-[clamp(30px,3vw,42px)] font-bold leading-[1.08] tracking-[-0.025em] ${
                          isDark
                            ? "text-white"
                            : "text-[#0F172A] dark:text-white"
                        }`}
                      >
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-[16.5px] font-semibold leading-[1.55] ${
                      isDark
                        ? "text-slate-200"
                        : "text-[#1E293B] dark:text-slate-100"
                    }`}
                  >
                    {service.tagline}
                  </p>

                  <p
                    className={`mt-2.5 text-[15px] leading-[1.72] ${
                      isDark
                        ? "text-slate-300"
                        : "text-[#475569] dark:text-slate-300"
                    }`}
                  >
                    {service.overview}
                  </p>

                  {/* 2x2 Animated Capability Cards */}
                  <div className="mt-7 grid grid-cols-2 gap-3.5">
                    {service.capabilities.map((cap, capIdx) => (
                      <motion.div
                        key={cap.title}
                        initial={
                          reducedMotion ? undefined : { opacity: 0, y: 14 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.4,
                          delay: capIdx * 0.06,
                          ease: "easeOut",
                        }}
                        whileHover={
                          reducedMotion ? undefined : { y: -4, scale: 1.01 }
                        }
                        className={`rounded-[8px] border p-4 transition-colors ${
                          isDark
                            ? "border-white/12 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                            : "border-[#E1E9F5] bg-[#F7FAFE] hover:border-[#1D4ED8]/35 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: service.color }}
                          >
                            <CheckIcon
                              sx={{ fontSize: 13 }}
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <h3
                              className={`font-display text-[14px] font-bold leading-snug ${
                                isDark
                                  ? "text-white"
                                  : "text-[#0F172A] dark:text-white"
                              }`}
                            >
                              {cap.title}
                            </h3>
                            <p
                              className={`mt-1 text-[12.5px] leading-[1.55] ${
                                isDark
                                  ? "text-slate-300"
                                  : "text-[#475569] dark:text-slate-300"
                              }`}
                            >
                              {cap.detail}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Key Deliverables Architectural Bar */}
                  <div
                    className={`mt-6 rounded-[8px] border p-5 ${
                      isDark
                        ? "border-white/12 bg-white/[0.03]"
                        : "border-[#E1E9F5] bg-[#F7FAFE]/75 dark:border-slate-800 dark:bg-slate-900/60"
                    }`}
                  >
                    <div
                      className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                        isDark
                          ? "text-slate-400"
                          : "text-[#64748B] dark:text-slate-400"
                      }`}
                    >
                      Key Engineering Deliverables
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
                      {service.deliverables.map((del, delIdx) => (
                        <div
                          key={del}
                          className={`flex items-start gap-2 text-[13px] leading-[1.5] ${
                            isDark
                              ? "text-slate-100"
                              : "text-[#0F172A] dark:text-slate-100"
                          }`}
                        >
                          <span
                            className="font-display text-[12px] font-extrabold"
                            style={{
                              color: isDark
                                ? service.accentLight
                                : service.color,
                            }}
                          >
                            {String(delIdx + 1).padStart(2, "0")}
                          </span>
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <motion.a
                      href="/contact"
                      onClick={(e) => {
                        if (!onNavigate) return;
                        e.preventDefault();
                        setSelectedServiceId(service.id);
                        onNavigate("contact");
                      }}
                      whileHover={
                        reducedMotion ? undefined : { y: -2, scale: 1.02 }
                      }
                      whileTap={{ scale: 0.97 }}
                      style={{ backgroundColor: service.color }}
                      className="shimmer-btn group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-full px-6 text-[14px] font-semibold text-white shadow-md transition-opacity hover:opacity-95"
                    >
                      <span className="relative z-10">
                        Get {service.shortLabel} Consultation
                      </span>
                      <HoverArrow size={15} className="relative z-10" />
                    </motion.a>

                    {nextService && (
                      <button
                        type="button"
                        onClick={() => scrollToDiscipline(nextService.id)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 text-[13.5px] font-semibold transition-colors ${
                          isDark
                            ? "border-white/18 bg-white/6 text-slate-200 hover:border-white/35 hover:text-white"
                            : "border-[#DCE6F5] bg-white text-[#334155] hover:border-[#1D4ED8]/45 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        }`}
                      >
                        <span>Next: {nextService.title}</span>
                        <ArrowDownwardIcon
                          sx={{ fontSize: 15 }}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
