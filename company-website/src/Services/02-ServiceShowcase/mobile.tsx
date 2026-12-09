import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Icon3D } from "../../components/ui/Icon3D";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import ServiceVisualStage from "../components/ServiceVisualStage";
import type { ServiceShowcaseProps } from "./data";

export default function ServiceShowcaseMobile({
  onNavigate,
}: ServiceShowcaseProps) {
  const reducedMotion = useReducedMotion();
  const selectedServiceId = useAppStore((s) => s.selectedServiceId);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);
  const setServicesSubNavActive = useAppStore(
    (s) => s.setServicesSubNavActive
  );

  const [scrolledId, setScrolledId] = useState<ServiceId | null>(null);
  const [showSectionBar, setShowSectionBar] = useState(false);
  const inViewId = scrolledId ?? selectedServiceId;

  useEffect(() => {
    let rafId = 0;

    const evaluateBar = () => {
      rafId = 0;
      const heroEl = document.getElementById("services-hero");
      const showcaseEl = document.getElementById("service-showcase");
      if (!heroEl || !showcaseEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const showcaseRect = showcaseEl.getBoundingClientRect();
      const active = heroRect.bottom <= 12 && showcaseRect.bottom > 96;
      setShowSectionBar(active);
      setServicesSubNavActive(active);
    };

    const scheduleEval = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluateBar);
    };

    evaluateBar();
    window.addEventListener("scroll", scheduleEval, { passive: true });
    window.addEventListener("resize", scheduleEval);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEval);
      window.removeEventListener("resize", scheduleEval);
      setServicesSubNavActive(false);
    };
  }, [setServicesSubNavActive]);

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
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.15, 0.4] }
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
      <AnimatePresence>
        {showSectionBar && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-50 border-b border-[#E1E9F5] bg-white/95 shadow-sm backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/92"
          >
            <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2">
              {serviceCatalog.map((svc) => {
                const isActive = inViewId === svc.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => scrollToDiscipline(svc.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-bold transition-colors ${
                      isActive
                        ? "border-[#1D4ED8]/50 bg-[#EEF3FD] text-[#0F172A] dark:border-sky-400/50 dark:bg-slate-800 dark:text-white"
                        : "border-[#E1E9F5] bg-[#F7FAFE] text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    }`}
                  >
                    <span>{svc.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {serviceCatalog.map((service, idx) => {
        const isTinted = idx % 2 === 1;

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[58px] overflow-hidden border-b border-[#E1E9F5] py-12 dark:border-slate-800 ${
              isTinted
                ? "bg-[#F7FAFE] dark:bg-[var(--bg-subtle)]"
                : "bg-white dark:bg-[var(--bg)]"
            }`}
          >
            <div className="mx-auto w-full px-5">
              <ServiceVisualStage service={service} />

              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="mt-6"
              >
                <div className="flex items-center gap-3">
                  <Icon3D
                    name={service.icon}
                    size={38}
                    bgGradient={service.color}
                    flat
                  />
                  <div>
                    <span
                      className="block font-display text-[11.5px] font-bold tracking-[0.12em] tabular-nums"
                      style={{ color: service.color }}
                    >
                      {service.indexLabel}
                    </span>
                    <h2 className="mt-0.5 font-display text-[23px] font-bold leading-[1.15] text-[#0F172A] dark:text-white">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569] dark:text-slate-300">
                  {service.overview}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E293B] dark:text-slate-200"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: service.color }}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <a
                    href="/contact"
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      setSelectedServiceId(service.id);
                      onNavigate("contact");
                    }}
                    className="inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-[#1D4ED8] dark:text-sky-400"
                  >
                    <span>Ask about this service</span>
                    <ArrowForwardIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
