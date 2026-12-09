import { useEffect, useState } from "react";
import { motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import { Icon3D } from "../../components/ui/Icon3D";
import { HoverArrow } from "../../components/ui/HoverArrow";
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
      <div className="sticky top-0 z-40 border-y border-[#E1E9F5] bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/92">
        <div className="mx-auto flex w-full max-w-[1040px] items-center gap-1.5 overflow-x-auto px-6 py-2">
          {serviceCatalog.map((svc) => {
            const isActive = inViewId === svc.id;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => scrollToDiscipline(svc.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-bold transition-colors ${
                  isActive
                    ? "border-[#1D4ED8]/50 bg-[#EEF3FD] text-[#0F172A] dark:border-sky-400/50 dark:bg-slate-800 dark:text-white"
                    : "border-transparent text-[#475569] dark:text-slate-400"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: svc.color }}
                  aria-hidden="true"
                />
                <span>{svc.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {serviceCatalog.map((service, idx) => {
        const isDark = idx % 2 === 1;
        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[56px] overflow-hidden py-16 ${
              isDark
                ? "border-y border-white/10 bg-[linear-gradient(155deg,#050D1E_0%,#0A1931_52%,#071526_100%)] text-white"
                : "bg-white text-[#0F172A] dark:bg-[var(--bg)] dark:text-white"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
              style={{ backgroundColor: service.color }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[920px] px-7">
              <div className="flex items-start gap-3.5">
                <Icon3D
                  name={service.icon}
                  size={44}
                  bgGradient={service.color}
                  flat
                />
                <div>
                  <div
                    className="font-display text-[12px] font-black tracking-[0.14em]"
                    style={{
                      color: isDark ? service.accentLight : service.color,
                    }}
                  >
                    DISCIPLINE {service.indexLabel} · {service.engagementModel}
                  </div>
                  <h2
                    className={`mt-1 font-display text-[32px] font-bold leading-tight ${
                      isDark ? "text-white" : "text-[#0F172A] dark:text-white"
                    }`}
                  >
                    {service.title}
                  </h2>
                </div>
              </div>

              <p
                className={`mt-3 text-[15px] leading-[1.7] ${
                  isDark
                    ? "text-slate-300"
                    : "text-[#475569] dark:text-slate-300"
                }`}
              >
                {service.overview}
              </p>

              <div className="mt-6">
                <ServiceVisualStage service={service} darkSurface={isDark} />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                {service.capabilities.map((cap) => (
                  <motion.div
                    key={cap.title}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    className={`rounded-[8px] border p-4 ${
                      isDark
                        ? "border-white/12 bg-white/[0.04]"
                        : "border-[#E1E9F5] bg-[#F7FAFE] dark:border-slate-800 dark:bg-slate-900/75"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: service.color }}
                      >
                        <CheckIcon sx={{ fontSize: 12 }} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[13.5px] font-bold">
                          {cap.title}
                        </h3>
                        <p
                          className={`mt-1 text-[12.5px] leading-[1.5] ${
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

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-current/10 pt-5">
                <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-[12.5px]">
                  {service.deliverables.map((del, delIdx) => (
                    <div key={del} className="flex items-start gap-1.5">
                      <span
                        className="font-display font-bold"
                        style={{
                          color: isDark ? service.accentLight : service.color,
                        }}
                      >
                        {String(delIdx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={
                          isDark
                            ? "text-slate-200"
                            : "text-[#334155] dark:text-slate-200"
                        }
                      >
                        {del}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="/contact"
                  onClick={(e) => {
                    if (!onNavigate) return;
                    e.preventDefault();
                    setSelectedServiceId(service.id);
                    onNavigate("contact");
                  }}
                  style={{ backgroundColor: service.color }}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-white"
                >
                  <span>Get {service.shortLabel} Consultation</span>
                  <HoverArrow size={14} />
                </a>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
