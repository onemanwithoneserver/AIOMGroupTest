import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import WorkspacesOutlinedIcon from "@mui/icons-material/WorkspacesOutlined";
import { ShowcaseTechLogo } from "./ShowcaseTechLogo";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { Icon3D } from "../../components/ui/Icon3D";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import ShowcaseVisual from "./ShowcaseVisual";
import { showcaseServices, type ServiceShowcaseProps } from "./data";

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
    const els = showcaseServices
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
            initial={reducedMotion ? { opacity: 1 } : { y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -72, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
          >
            <div className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[56px] w-fit max-w-full items-center justify-center overflow-hidden rounded-full px-3.5">
              <nav
                aria-label="Services quick jump"
                className="relative z-10 flex w-fit max-w-full items-center justify-center overflow-x-auto"
              >
                <div className="inline-flex items-center gap-0.5 p-1">
                  {showcaseServices.map((svc) => {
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
                            transition={{ duration: 0.2 }}
                            className="absolute inset-x-3 bottom-0 z-10 h-0.5 rounded-full"
                            style={{ backgroundColor: svc.accent }}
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

      {showcaseServices.map((service, idx) => {
        const isTinted = idx % 2 === 0;
        const visualOnLeft = idx % 2 === 0;

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[68px] border-b border-[#E1E9F5] py-20 dark:border-slate-800 ${
              isTinted
                ? "bg-[#F7FAFE] dark:bg-[var(--bg-subtle)]"
                : "bg-white dark:bg-[var(--bg)]"
            }`}
          >
            <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
              <div className="grid grid-cols-12 items-center gap-12 xl:gap-14">
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className={`col-span-5 ${
                    visualOnLeft ? "order-1" : "order-2"
                  }`}
                >
                  <ShowcaseVisual service={service} />
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
                  className={`col-span-7 ${
                    visualOnLeft ? "order-2" : "order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon3D
                      name={service.icon}
                      size={32}
                      bgGradient={service.accent}
                      flat
                    />
                    <span
                      className="text-[11.5px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: service.accent }}
                    >
                      {service.eyebrow}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-[clamp(30px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
                    {service.title}
                  </h2>

                  <p className="mt-3.5 text-[15px] leading-[1.7] text-[#334155] dark:text-slate-300">
                    {service.overview}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#E1E9F5] py-3 text-[12.5px] dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] dark:text-slate-100">
                      <ScheduleOutlinedIcon
                        sx={{ fontSize: 16, color: service.accent }}
                        aria-hidden="true"
                      />
                      <span>{service.milestone}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-slate-300">
                      <WorkspacesOutlinedIcon
                        sx={{ fontSize: 16, color: service.accent }}
                        aria-hidden="true"
                      />
                      <span>{service.engagementModel}</span>
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-5">
                    {service.capabilities.map((cap) => (
                      <div
                        key={cap.title}
                        className="border-t border-[#E1E9F5] pt-3.5 dark:border-slate-800"
                      >
                        <span
                          className="mb-2 block h-[2px] w-5 rounded-full"
                          style={{ backgroundColor: service.accent }}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-[14px] font-bold leading-snug text-[#0F172A] dark:text-white">
                          {cap.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.58] text-[#475569] dark:text-slate-300">
                          {cap.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        if (!onNavigate) return;
                        e.preventDefault();
                        setSelectedServiceId(service.id);
                        onNavigate("contact");
                      }}
                      className="group inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 font-display text-[13.5px] font-bold text-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      style={{ backgroundColor: service.accent }}
                    >
                      <span>{service.ctaLabel}</span>
                      <HoverArrow size={15} />
                    </a>
                  </div>
                </motion.div>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 rounded-xl border border-[#E1E9F5] bg-[#EEF2F7]/75 px-8 py-5 dark:border-slate-800 dark:bg-slate-900/70">
                {service.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <div
                      className="font-display text-[24px] font-extrabold leading-tight tracking-[-0.02em]"
                      style={{ color: service.accent }}
                    >
                      {outcome.value}
                    </div>
                    <div className="mt-0.5 text-[12.5px] font-medium text-[#475569] dark:text-slate-300">
                      {outcome.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-10">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    What you get
                  </div>
                  <ul className="mt-3 space-y-2">
                    {service.whatYouGet.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-[1.55] text-[#334155] dark:text-slate-200"
                      >
                        <CheckIcon
                          sx={{ fontSize: 15, color: service.accent }}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    Ideal for
                  </div>
                  <ul className="mt-3 space-y-2">
                    {service.idealFor.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-[1.55] text-[#334155] dark:text-slate-200"
                      >
                        <CheckIcon
                          sx={{ fontSize: 15, color: service.accent }}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                    Built with
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.builtWith.map((tech) => (
                      <span
                        key={tech.label}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1]/85 bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[#1E293B] shadow-2xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <ShowcaseTechLogo id={tech.logo} className="h-4 w-4 shrink-0" />
                        <span>{tech.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
