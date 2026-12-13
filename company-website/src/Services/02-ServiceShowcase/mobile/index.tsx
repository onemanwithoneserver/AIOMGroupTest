import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { Icon3D } from "../../../components/ui/Icon3D";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import type { ServiceId } from "../../../components/store/useAppStore";
import {
  ServiceVisual,
  TechLogo,
  showcaseServices,
  useShowcaseNav,
  type ServiceShowcaseProps,
  type ShowcaseServiceItem,
} from "../data";

type MobileDetailTab = "capabilities" | "outcomes" | "delivery" | "tech";

function MobileServiceAccordion({
  service,
  isExpanded,
  onToggle,
  onCtaClick,
}: {
  service: ShowcaseServiceItem;
  isExpanded: boolean;
  onToggle: () => void;
  onCtaClick: (e: React.MouseEvent<HTMLAnchorElement>, id: ServiceId) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [tab, setTab] = useState<MobileDetailTab>("capabilities");
  const [activeCapIdx, setActiveCapIdx] = useState(0);

  return (
    <section
      id={`service-${service.id}`}
      className="scroll-mt-[68px] border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`mobile-panel-${service.id}`}
        className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
      >
        <div className="flex min-w-0 items-center gap-3">
          <Icon3D
            name={service.icon}
            size={32}
            bgGradient={service.accent}
            flat
          />
          <h3 className="truncate font-display text-[17px] font-extrabold text-[#0F172A] dark:text-white">
            {service.title}
          </h3>
        </div>

        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] bg-[var(--surface-solid)] text-[#334155] shadow-[0_2px_8px_-2px_rgba(15,23,42,0.09)] dark:text-slate-200 dark:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.4)]"
          aria-hidden="true"
        >
          <ExpandMoreIcon sx={{ fontSize: 20 }} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`mobile-panel-${service.id}`}
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-4 px-5 pb-6">
              {/* Context-Aware Visual */}
              <ServiceVisual
                service={service}
                activeCapIdx={activeCapIdx}
                onSelectCap={setActiveCapIdx}
                compact
              />

              {/* Compact Tab Switcher for Fast Mobile Scanning */}
              <div
                role="tablist"
                aria-label={`${service.title} details`}
                className="grid grid-cols-4 gap-1 rounded-[8px] bg-[var(--bg-subtle)] p-1 shadow-[inset_0_1px_3px_rgba(15,23,42,0.05)]"
              >
                {(
                  [
                    { id: "capabilities", label: "Core" },
                    { id: "outcomes", label: "Impact" },
                    { id: "delivery", label: "Flow" },
                    { id: "tech", label: "Stack" },
                  ] as const
                ).map((t) => {
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(t.id)}
                      className={`min-h-[38px] cursor-pointer rounded-[4px] text-[11.5px] font-bold transition-colors ${
                        active
                          ? "text-white shadow-2xs"
                          : "text-[#475569] dark:text-slate-300"
                      }`}
                      style={active ? { backgroundColor: service.accent } : undefined}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {tab === "capabilities" && (
                  <motion.div
                    key="capabilities"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-2.5"
                  >
                    {service.capabilities.map((cap, idx) => {
                      const active = idx === activeCapIdx;
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          onClick={() => setActiveCapIdx(idx)}
                          className="w-full cursor-pointer rounded-[8px] bg-[var(--surface-solid)] p-3.5 text-left shadow-[0_3px_12px_-3px_rgba(15,23,42,0.08),0_1px_3px_rgba(15,23,42,0.04)] transition-shadow dark:shadow-[0_4px_14px_-3px_rgba(0,0,0,0.4)]"
                          style={
                            active
                              ? {
                                  boxShadow: `0 8px 20px -6px rgba(15,23,42,0.14), 0 0 0 1.5px ${service.accent}`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                              {cap.title}
                            </span>
                            <span
                              className="shrink-0 font-mono text-[10px] font-bold"
                              style={{ color: service.accent }}
                            >
                              {cap.signalMetric}
                            </span>
                          </div>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                            {cap.detail}
                          </p>
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {tab === "outcomes" && (
                  <motion.div
                    key="outcomes"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <dl className="grid grid-cols-3 gap-2">
                      {service.outcomes.map((o) => (
                        <div
                          key={o.label}
                          className="rounded-[8px] bg-[var(--surface-solid)] p-3 shadow-[0_3px_12px_-3px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-[0_4px_14px_-3px_rgba(0,0,0,0.4)]"
                        >
                          <dt className="font-display text-[16px] font-extrabold text-[#0F172A] dark:text-white">
                            {o.value}
                          </dt>
                          <dd className="mt-0.5 text-[11px] leading-snug text-[#475569] dark:text-slate-300">
                            {o.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="space-y-2">
                      {service.whatYouGet.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] text-[#1E293B] dark:text-slate-200"
                        >
                          <span
                            className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[4px] text-white"
                            style={{ backgroundColor: service.accent }}
                          >
                            <CheckIcon sx={{ fontSize: 12 }} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {tab === "delivery" && (
                  <motion.div
                    key="delivery"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3"
                  >
                    <ol className="space-y-2">
                      {service.deliverySteps.map((step) => (
                        <li
                          key={step.phase}
                          className="flex items-center justify-between gap-2 rounded-[8px] bg-[var(--surface-solid)] px-3 py-2.5 shadow-[0_3px_12px_-3px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-[0_4px_14px_-3px_rgba(0,0,0,0.4)]"
                        >
                          <span className="flex items-center gap-2 text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                            <span
                              className="grid h-5 w-5 place-items-center rounded-[4px] font-mono text-[10px] text-white"
                              style={{ backgroundColor: service.accent }}
                            >
                              {step.phase}
                            </span>
                            {step.title}
                          </span>
                          <span className="font-mono text-[10.5px] font-bold text-[#64748B] dark:text-slate-400">
                            {step.duration}
                          </span>
                        </li>
                      ))}
                    </ol>
                    <div className="space-y-2">
                      {service.industryCases.map((ic) => (
                        <div
                          key={ic.sector}
                          className="rounded-[8px] bg-[var(--surface-solid)] p-3 shadow-[0_3px_12px_-3px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-[0_4px_14px_-3px_rgba(0,0,0,0.4)]"
                        >
                          <span
                            className="inline-block rounded-[4px] px-2 py-0.5 text-[10px] font-extrabold uppercase"
                            style={{
                              backgroundColor: service.accentSoft,
                              color: service.accent,
                            }}
                          >
                            {ic.sector}
                          </span>
                          <p className="mt-1.5 text-[12.5px] text-[#475569] dark:text-slate-300">
                            {ic.scenario}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {tab === "tech" && (
                  <motion.ul
                    key="tech"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-wrap gap-2"
                  >
                    {service.builtWith.map((tech) => (
                      <li
                        key={tech.label}
                        className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--surface-solid)] px-2.5 py-1.5 text-[12px] font-semibold text-[#1E293B] shadow-[0_2px_8px_-2px_rgba(15,23,42,0.08)] dark:text-slate-200 dark:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.4)]"
                      >
                        <TechLogo id={tech.logo} className="h-4 w-4 shrink-0" />
                        <span>{tech.label}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>

              <a
                href="/contact"
                onClick={(e) => onCtaClick(e, service.id)}
                style={{ backgroundColor: service.accent }}
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 text-[14px] font-bold text-white shadow-sm"
              >
                <span>{service.ctaLabel}</span>
                <HoverArrow size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default function ServiceShowcaseMobile({
  onNavigate,
}: ServiceShowcaseProps) {
  const reducedMotion = useReducedMotion();
  const {
    activeServiceId,
    selectedServiceId,
    showStickyBar,
    setSelectedServiceId,
    jumpToService,
  } = useShowcaseNav();

  const selectedIndex = Math.max(
    0,
    showcaseServices.findIndex((s) => s.id === selectedServiceId)
  );

  const [carouselOverride, setCarouselOverride] = useState<{
    forSelected: ServiceId;
    idx: number;
  } | null>(null);
  const [expandedOverride, setExpandedOverride] = useState<{
    forSelected: ServiceId;
    id: ServiceId | null;
  } | null>(null);

  const carouselIdx =
    carouselOverride?.forSelected === selectedServiceId
      ? carouselOverride.idx
      : selectedIndex;
  const expandedId =
    expandedOverride?.forSelected === selectedServiceId
      ? expandedOverride.id
      : selectedServiceId;

  function setCarouselIdx(next: number | ((prev: number) => number)) {
    const resolved = typeof next === "function" ? next(carouselIdx) : next;
    setCarouselOverride({ forSelected: selectedServiceId, idx: resolved });
  }

  function setExpandedId(
    next: ServiceId | null | ((prev: ServiceId | null) => ServiceId | null)
  ) {
    const resolved = typeof next === "function" ? next(expandedId) : next;
    setExpandedOverride({ forSelected: selectedServiceId, id: resolved });
  }

  const swipedService = showcaseServices[carouselIdx] ?? showcaseServices[0];

  function handleSwipeEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -45) {
      setCarouselIdx((prev) => (prev + 1) % showcaseServices.length);
    } else if (info.offset.x > 45) {
      setCarouselIdx(
        (prev) => (prev - 1 + showcaseServices.length) % showcaseServices.length
      );
    }
  }

  function handleCtaClick(e: React.MouseEvent<HTMLAnchorElement>, id: ServiceId) {
    setSelectedServiceId(id);
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  return (
    <div id="service-showcase" className="relative">
      {/* Single Sticky Mobile Quick-Jump Strip */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -56, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -56, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2.5"
          >
            <nav
              aria-label="Services quick jump"
              className="liquid-glass-pill pointer-events-auto flex h-[48px] w-full items-center gap-1 overflow-x-auto rounded-full px-2.5"
            >
              {showcaseServices.map((svc) => {
                const isActive = activeServiceId === svc.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => {
                      setExpandedId(svc.id);
                      jumpToService(svc.id, reducedMotion);
                    }}
                    className={`min-h-[34px] shrink-0 cursor-pointer rounded-full px-3 text-[12px] font-bold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[#475569] dark:text-slate-300"
                    }`}
                    style={isActive ? { backgroundColor: svc.accent } : undefined}
                  >
                    {svc.shortLabel}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Native-Feel Swipeable Service Explorer */}
      <section className="bg-[var(--bg-subtle)] px-5 py-10">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F766E] dark:text-teal-300">
              Swipe Services ({carouselIdx + 1}/{showcaseServices.length})
            </span>
            <h2 className="mt-1 font-display text-[22px] font-extrabold leading-tight text-[#0F172A] dark:text-white">
              Eight specialized practices
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous service"
              onClick={() =>
                setCarouselIdx(
                  (prev) =>
                    (prev - 1 + showcaseServices.length) %
                    showcaseServices.length
                )
              }
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[8px] bg-[var(--surface-solid)] text-[#0F172A] shadow-[0_3px_10px_-3px_rgba(15,23,42,0.1)] dark:text-white dark:shadow-[0_4px_12px_-3px_rgba(0,0,0,0.4)]"
            >
              <ChevronLeftIcon sx={{ fontSize: 20 }} />
            </button>
            <button
              type="button"
              aria-label="Next service"
              onClick={() =>
                setCarouselIdx((prev) => (prev + 1) % showcaseServices.length)
              }
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[8px] bg-[var(--surface-solid)] text-[#0F172A] shadow-[0_3px_10px_-3px_rgba(15,23,42,0.1)] dark:text-white dark:shadow-[0_4px_12px_-3px_rgba(0,0,0,0.4)]"
            >
              <ChevronRightIcon sx={{ fontSize: 20 }} />
            </button>
          </div>
        </div>

        <motion.div
          key={swipedService.id}
          drag={reducedMotion ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={handleSwipeEnd}
          initial={reducedMotion ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-5 cursor-grab rounded-[8px] bg-[var(--surface-solid)] p-4 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.10),0_2px_8px_-2px_rgba(15,23,42,0.05)] active:cursor-grabbing dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-center gap-3">
            <Icon3D
              name={swipedService.icon}
              size={32}
              bgGradient={swipedService.accent}
              flat
            />
            <div className="font-display text-[17px] font-extrabold text-[#0F172A] dark:text-white">
              {swipedService.title}
            </div>
          </div>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
            {swipedService.tagline}
          </p>

          <dl className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3">
            {swipedService.outcomes.map((o) => (
              <div key={o.label}>
                <dt className="font-display text-[14.5px] font-extrabold text-[#0F172A] dark:text-white">
                  {o.value}
                </dt>
                <dd className="text-[10.5px] leading-snug text-[#64748B] dark:text-slate-400">
                  {o.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setExpandedId(swipedService.id);
                jumpToService(swipedService.id, reducedMotion);
              }}
              style={{ backgroundColor: swipedService.accent }}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full text-[13px] font-bold text-white"
            >
              <span>Inspect Details</span>
              <HoverArrow size={14} />
            </button>
            <a
              href="/contact"
              onClick={(e) => handleCtaClick(e, swipedService.id)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--surface-solid)] px-4 text-[13px] font-bold text-[#0F172A] shadow-[0_3px_10px_-2px_rgba(15,23,42,0.1)] dark:text-white dark:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.4)]"
            >
              {swipedService.ctaLabel}
            </a>
          </div>
        </motion.div>

        {/* Pagination Dots */}
        <div className="mt-4 flex justify-center gap-1.5">
          {showcaseServices.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show ${s.title}`}
              onClick={() => setCarouselIdx(idx)}
              className="h-1.5 cursor-pointer rounded-full transition-all"
              style={{
                width: idx === carouselIdx ? 22 : 6,
                backgroundColor: idx === carouselIdx ? s.accent : "#CBD5E1",
              }}
            />
          ))}
        </div>
      </section>

      {/* Tap-to-Expand Dedicated Service Accordions */}
      {showcaseServices.map((service) => (
        <MobileServiceAccordion
          key={service.id}
          service={service}
          isExpanded={expandedId === service.id}
          onToggle={() =>
            setExpandedId((prev) => (prev === service.id ? null : service.id))
          }
          onCtaClick={handleCtaClick}
        />
      ))}
    </div>
  );
}
