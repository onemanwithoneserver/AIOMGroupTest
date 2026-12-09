import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { assetUrl } from "../../components/data/siteData";
import { Icon3D } from "../../components/ui/Icon3D";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import ServiceVisualStage from "../components/ServiceVisualStage";
import type { ServiceShowcaseProps } from "./data";

export default function ServiceShowcaseTablet({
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
  const [expandedDeliverables, setExpandedDeliverables] = useState<
    Record<string, boolean>
  >({});
  const inViewId = scrolledId ?? selectedServiceId;
  const activeIndex = Math.max(
    0,
    serviceCatalog.findIndex((svc) => svc.id === inViewId)
  );
  const activeService = serviceCatalog[activeIndex] ?? serviceCatalog[0];
  const progressPct = ((activeIndex + 1) / serviceCatalog.length) * 100;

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

  function toggleDeliverables(id: string) {
    setExpandedDeliverables((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div id="service-showcase" className="relative">
      <AnimatePresence>
        {showSectionBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -64, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-2.5"
          >
            <div className="pointer-events-auto relative mx-auto flex h-[52px] w-full max-w-[960px] items-center gap-2.5 overflow-hidden rounded-full border border-[#E1E9F5]/95 bg-white/95 px-3 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.3)] backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/95">
              <a
                href="#home"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("home");
                }}
                aria-label="AIOM Group Home"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
              >
                <img
                  src={assetUrl("/Logo.png")}
                  alt="AIOM Logo"
                  width={20}
                  height={20}
                  className="h-5 w-5 object-contain"
                />
              </a>

              <div className="flex flex-1 items-center gap-1 overflow-x-auto rounded-full border border-[#E1E9F5]/80 bg-[#F7FAFE] p-1 dark:border-slate-800 dark:bg-slate-950/75">
                {serviceCatalog.map((svc) => {
                  const isActive = inViewId === svc.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => scrollToDiscipline(svc.id)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition-all ${
                        isActive
                          ? "border-[#1D4ED8]/45 bg-white font-bold text-[#0F172A] shadow-2xs dark:border-sky-400/50 dark:bg-slate-800 dark:text-white"
                          : "border-transparent text-[#475569] dark:text-slate-400"
                      }`}
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: svc.color }}
                        aria-hidden="true"
                      />
                      <span>{svc.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 bottom-0 h-[2px] overflow-hidden rounded-full"
              >
                <motion.div
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, #1D4ED8 0%, ${activeService.color} 100%)`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {serviceCatalog.map((service, idx) => {
        const isTinted = idx % 2 === 1;
        const isExpanded = Boolean(expandedDeliverables[service.id]);

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[64px] overflow-hidden border-b border-[#E1E9F5] py-16 dark:border-slate-800 ${
              isTinted
                ? "bg-[#F7FAFE] dark:bg-[var(--bg-subtle)]"
                : "bg-white dark:bg-[var(--bg)]"
            }`}
          >
            <div className="mx-auto w-full max-w-[980px] px-7">
              <div className="grid grid-cols-12 items-center gap-8">
                <div className="col-span-5">
                  <ServiceVisualStage service={service} />
                </div>

                <div className="col-span-7">
                  <div className="flex items-center gap-3.5">
                    <Icon3D
                      name={service.icon}
                      size={44}
                      bgGradient={service.color}
                      flat
                    />
                    <div>
                      <span
                        className="block text-[11px] font-bold uppercase tracking-[0.12em]"
                        style={{ color: service.color }}
                      >
                        {service.indexLabel} / 08 · {service.stageBadge}
                      </span>
                      <h2 className="mt-0.5 font-display text-[26px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#334155] dark:text-slate-200">
                    {service.overview}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-[12px] font-semibold text-[#475569] dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 text-[#0F172A] dark:text-white">
                      <ScheduleOutlinedIcon
                        sx={{ fontSize: 15, color: service.color }}
                        aria-hidden="true"
                      />
                      {service.timeline}
                    </span>
                    <span>· {service.engagementModel}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3.5">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: service.color }}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                          {cap.title}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-[1.55] text-[#475569] dark:text-slate-300">
                          {cap.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-[#E1E9F5] bg-white/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/65">
                <button
                  type="button"
                  onClick={() => toggleDeliverables(service.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
                >
                  <span className="text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                    Deliverables &amp; Expected Outcomes ({service.deliverables.length})
                  </span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 18, color: "#1D4ED8" }}
                    className={`transition-transform ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isExpanded && (
                  <div className="mt-3 grid grid-cols-2 gap-4 border-t border-[#E1E9F5] pt-3 dark:border-slate-800">
                    <ul className="space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[12.5px] text-[#1E293B] dark:text-slate-200"
                        >
                          <CheckCircleOutlineIcon
                            sx={{ fontSize: 15, color: service.color }}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-1.5">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2 text-[12.5px] text-[#475569] dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-5">
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (!onNavigate) return;
                    e.preventDefault();
                    setSelectedServiceId(service.id);
                    onNavigate("contact");
                  }}
                  className="group inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#1D4ED8] px-5 font-display text-[13.5px] font-bold text-white"
                >
                  <span>Get {service.shortLabel}</span>
                  <span
                    className="relative inline-flex h-4 w-4 items-center justify-center"
                    aria-hidden="true"
                  >
                    <ChevronRightIcon
                      sx={{ fontSize: 18 }}
                      className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0"
                    />
                    <ArrowForwardIcon
                      sx={{ fontSize: 15 }}
                      className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </span>
                </a>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
