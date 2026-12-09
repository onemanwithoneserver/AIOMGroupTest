import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { assetUrl } from "../../components/data/siteData";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { Icon3D } from "../../components/ui/Icon3D";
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
      
      <AnimatePresence>
        {showSectionBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -68, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -68, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 z-50 border-b border-[#E1E9F5]/95 bg-white/95 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/92"
          >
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
                          layoutId="section02ServicePillDesktop"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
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
          </motion.div>
        )}
      </AnimatePresence>

      {serviceCatalog.map((service, idx) => {
        const isTinted = idx % 2 === 1;
        const visualOnLeft = idx % 2 === 0;

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[68px] overflow-hidden border-b border-[#E1E9F5] py-22 dark:border-slate-800 ${
              isTinted
                ? "bg-[#F7FAFE] dark:bg-[var(--bg-subtle)]"
                : "bg-white dark:bg-[var(--bg)]"
            }`}
          >
            <div className="mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
              <div className="grid grid-cols-12 items-center gap-14">
                <motion.div
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: visualOnLeft ? -26 : 26, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`col-span-6 ${
                    visualOnLeft ? "order-1" : "order-2"
                  }`}
                >
                  <ServiceVisualStage service={service} darkSurface={false} />
                </motion.div>

                <motion.div
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: visualOnLeft ? 26 : -26, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`col-span-6 ${
                    visualOnLeft ? "order-2 pl-4" : "order-1 pr-4"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon3D
                      name={service.icon}
                      size={48}
                      bgGradient={service.color}
                      flat
                    />
                    <div>
                      <h2 className="mt-0.5 font-display text-[clamp(28px,2.8vw,38px)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-[1.72] text-[#475569] dark:text-slate-300">
                    {service.overview}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-3 text-[14.5px] font-medium text-[#1E293B] dark:text-slate-200"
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

                  <div className="mt-7">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        if (!onNavigate) return;
                        e.preventDefault();
                        setSelectedServiceId(service.id);
                        onNavigate("contact");
                      }}
                      className="group inline-flex items-center gap-2 font-display text-[14.5px] font-bold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      <span>Ask about this service</span>
                      <ArrowForwardIcon
                        sx={{ fontSize: 16 }}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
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
