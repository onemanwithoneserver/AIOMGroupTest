import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import WorkspacesOutlinedIcon from "@mui/icons-material/WorkspacesOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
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
  const [expandedDeliverables, setExpandedDeliverables] = useState<
    Record<string, boolean>
  >({});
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

  function toggleDeliverables(id: string) {
    setExpandedDeliverables((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div id="service-showcase" className="relative">
      <AnimatePresence>
        {showSectionBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -72, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
          >
            <div className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[58px] w-fit max-w-full items-center justify-center overflow-hidden rounded-full px-3.5">
              <nav
                aria-label="Services quick jump"
                className="relative z-10 flex w-fit max-w-full items-center justify-center overflow-x-auto"
              >
                <div className="inline-flex items-center gap-0.5 p-1">
                  {serviceCatalog.map((svc) => {
                    const isActive = inViewId === svc.id;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => scrollToDiscipline(svc.id)}
                        className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                          isActive
                            ? "font-bold text-[#0F172A] dark:text-white"
                            : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="section02ServicePillDesktop"
                            transition={{
                              duration: 0.2,
                            }}
                            className="absolute inset-x-3 bottom-0 z-10 h-0.5 rounded-full bg-[#1D4ED8] dark:bg-sky-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10 whitespace-nowrap">
                          {svc.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {serviceCatalog.map((service, idx) => {
        const isTinted = idx % 2 === 1;
        const visualOnLeft = idx % 2 === 0;
        const isExpanded = Boolean(expandedDeliverables[service.id]);

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[68px] overflow-hidden border-b border-[#E1E9F5] py-20 dark:border-slate-800 ${
              isTinted
                ? "bg-[#F7FAFE] dark:bg-[var(--bg-subtle)]"
                : "bg-white dark:bg-[var(--bg)]"
            }`}
          >
            <div className="mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
              <div className="grid grid-cols-12 items-center gap-12 xl:gap-14">
                <motion.div
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: visualOnLeft ? -22 : 22, y: 10 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`col-span-5 ${
                    visualOnLeft ? "order-1" : "order-2"
                  }`}
                >
                  <ServiceVisualStage service={service} />
                </motion.div>

                <motion.div
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: visualOnLeft ? 22 : -22, y: 10 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`col-span-7 ${
                    visualOnLeft ? "order-2 pl-2" : "order-1 pr-2"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon3D
                      name={service.icon}
                      size={50}
                      bgGradient={service.color}
                      flat
                    />
                    <div>
                      <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em]">
                        <span
                          className="tabular-nums"
                          style={{ color: service.color }}
                        >
                          {service.indexLabel} / 08
                        </span>
                        <span className="text-[#CBD5E1] dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-[#0F766E] dark:text-teal-300">
                          {service.stageBadge}
                        </span>
                      </div>
                      <h2 className="mt-0.5 font-display text-[clamp(28px,2.8vw,38px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155] dark:text-slate-200">
                    {service.overview}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#E1E9F5] py-3 text-[12.5px] dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] dark:text-slate-100">
                      <ScheduleOutlinedIcon
                        sx={{ fontSize: 16, color: service.color }}
                        aria-hidden="true"
                      />
                      <span>{service.timeline}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-slate-300">
                      <WorkspacesOutlinedIcon
                        sx={{ fontSize: 16, color: "#0F766E" }}
                        aria-hidden="true"
                      />
                      <span>{service.engagementModel}</span>
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3.5">
                    {service.capabilities.map((cap) => (
                      <div
                        key={cap.title}
                        className="rounded-xl border border-[#E1E9F5] bg-white p-4 transition-shadow hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-900/75"
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: service.color }}
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="font-display text-[14px] font-bold leading-snug text-[#0F172A] dark:text-white">
                              {cap.title}
                            </h3>
                            <p className="mt-1 text-[12.5px] leading-[1.58] text-[#475569] dark:text-slate-300">
                              {cap.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-[#E1E9F5] bg-white/85 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900/65">
                    <button
                      type="button"
                      onClick={() => toggleDeliverables(service.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                          Deliverables &amp; Expected Outcomes
                        </span>
                        <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] dark:text-white">
                          {service.deliverables.length} tangible deliverables ·
                          Ideal for {service.idealFor.toLowerCase()}
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#CBD5E1] bg-[#F7FAFE] px-3 py-1 text-[11.5px] font-bold text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300">
                        <span>{isExpanded ? "Hide" : "Expand"}</span>
                        <KeyboardArrowDownIcon
                          sx={{ fontSize: 16 }}
                          className={`transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={
                            reducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.24, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 grid grid-cols-2 gap-5 border-t border-[#E1E9F5] pt-4 dark:border-slate-800">
                            <div>
                              <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] dark:text-slate-400">
                                What You Receive
                              </div>
                              <ul className="mt-2.5 space-y-2">
                                {service.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-[12.5px] leading-snug text-[#1E293B] dark:text-slate-200"
                                  >
                                    <CheckCircleOutlineIcon
                                      sx={{
                                        fontSize: 15,
                                        color: service.color,
                                      }}
                                      className="mt-0.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] dark:text-slate-400">
                                Delivery Outcomes
                              </div>
                              <ul className="mt-2.5 space-y-2">
                                {service.outcomes.map((outcome) => (
                                  <li
                                    key={outcome}
                                    className="flex items-start gap-2 text-[12.5px] leading-snug text-[#334155] dark:text-slate-300"
                                  >
                                    <span
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                                      aria-hidden="true"
                                    />
                                    <span>{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        if (!onNavigate) return;
                        e.preventDefault();
                        setSelectedServiceId(service.id);
                        onNavigate("contact");
                      }}
                      className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1D4ED8] px-5 font-display text-[13.5px] font-bold text-white transition-colors hover:bg-[#1E40AF]"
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
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
