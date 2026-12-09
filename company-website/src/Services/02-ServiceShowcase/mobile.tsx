import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import WorkspacesOutlinedIcon from "@mui/icons-material/WorkspacesOutlined";
import { Icon3D } from "../../components/ui/Icon3D";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import ServiceVisualStage from "../components/ServiceVisualStage";
import ServiceQuickNav from "./ServiceQuickNav";
import type { ServiceShowcaseProps } from "./data";

export default function ServiceShowcaseMobile({
  onNavigate,
}: ServiceShowcaseProps) {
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
            transition={{ duration: 0.22 }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2"
          >
            <ServiceQuickNav activeId={inViewId} onSelect={scrollToDiscipline} />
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

              <div className="mt-6">
                <div className="flex items-center gap-3">
                  <Icon3D
                    name={service.icon}
                    size={40}
                    bgGradient={service.color}
                    flat
                  />
                  <div>
                    <span
                      className="block text-[11px] font-bold uppercase tracking-[0.1em]"
                      style={{ color: service.color }}
                    >
                      {service.indexLabel} / 08 · {service.stageBadge}
                    </span>
                    <h2 className="mt-0.5 font-display text-[23px] font-extrabold leading-[1.15] text-[#0F172A] dark:text-white">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-3 text-[14px] leading-[1.65] text-[#334155] dark:text-slate-200">
                  {service.overview}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#0F172A] dark:text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <ScheduleOutlinedIcon
                      sx={{ fontSize: 15, color: service.color }}
                      aria-hidden="true"
                    />
                    {service.timeline}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-slate-300">
                    <WorkspacesOutlinedIcon
                      sx={{ fontSize: 15, color: "#0F766E" }}
                      aria-hidden="true"
                    />
                    {service.engagementModel}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {service.capabilities.map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/75"
                    >
                      <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-[#475569] dark:text-slate-300">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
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
                    className="group inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[#1D4ED8] px-5 font-display text-[13.5px] font-bold text-white"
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
            </div>
          </section>
        );
      })}
    </div>
  );
}
