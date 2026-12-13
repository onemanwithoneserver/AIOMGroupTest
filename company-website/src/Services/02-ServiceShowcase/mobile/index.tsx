import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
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
          <h3 className="truncate font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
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
                          <dt className="font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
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
                            className="inline-block rounded-[4px] px-2 py-0.5 text-[10px] font-bold uppercase"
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

  const [expandedOverride, setExpandedOverride] = useState<{
    forSelected: ServiceId;
    id: ServiceId | null;
  } | null>(null);

  const expandedId =
    expandedOverride?.forSelected === selectedServiceId
      ? expandedOverride.id
      : selectedServiceId;

  function setExpandedId(
    next: ServiceId | null | ((prev: ServiceId | null) => ServiceId | null)
  ) {
    const resolved = typeof next === "function" ? next(expandedId) : next;
    setExpandedOverride({ forSelected: selectedServiceId, id: resolved });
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
              className="service-quick-nav liquid-glass-pill pointer-events-auto mx-auto flex h-[52px] w-full items-center gap-0.5 overflow-x-auto rounded-full px-2"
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
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-full px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] ${
                      isActive
                        ? "font-bold text-[#0F172A] dark:text-white"
                        : "text-[#475569] dark:text-slate-300"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="serviceShowcaseMobileActiveBar"
                        transition={{ duration: 0.2 }}
                        className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full"
                        style={{ backgroundColor: svc.accent }}
                        aria-hidden="true"
                      />
                    )}
                    {svc.shortLabel}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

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
