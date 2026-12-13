import { memo, useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import RouteOutlinedIcon from "@mui/icons-material/RouteOutlined";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { Icon3D } from "../../../components/ui/Icon3D";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import type { PageView, ServiceId } from "../../../components/store/useAppStore";
import {
  ServiceVisual,
  TechLogo,
  type ShowcaseCapability,
  type ShowcaseServiceItem,
} from "../data";

interface ServiceSectionBandProps {
  service: ShowcaseServiceItem;
  index: number;
  isTablet: boolean;
  onSelectService: (id: ServiceId) => void;
  onNavigate?: (page: PageView, hash?: string) => void;
}

type ScopeMode = "capability" | "scope" | "deliverables" | "flow";

function CapabilityTile({
  cap,
  capIndex,
  isActive,
  isTablet,
  accent,
  accentSoft,
  onInspect,
}: {
  cap: ShowcaseCapability;
  capIndex: number;
  isActive: boolean;
  isTablet: boolean;
  accent: string;
  accentSoft: string;
  onInspect: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={isTablet ? undefined : onInspect}
      onFocus={onInspect}
      onClick={onInspect}
      aria-pressed={isActive}
      className={`group relative flex min-h-[72px] w-full cursor-pointer flex-col justify-between rounded-[8px] px-3.5 py-3 text-left transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
        isActive
          ? "bg-[var(--surface-solid)] shadow-[0_12px_28px_-10px_rgba(15,23,42,0.16)]"
          : "bg-[var(--surface-solid)] shadow-[0_3px_12px_-3px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_24px_-8px_rgba(15,23,42,0.12)] dark:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.42)]"
      }`}
      style={
        isActive
          ? {
              boxShadow: `0 12px 28px -10px rgba(15,23,42,0.14), 0 0 0 1.5px ${accent}`,
            }
          : undefined
      }
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-display text-[13.5px] leading-snug font-bold text-[#0F172A] dark:text-white">
          {cap.title}
        </span>
        <span
          className="shrink-0 rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] font-extrabold"
          style={{
            backgroundColor: isActive ? accent : accentSoft,
            color: isActive ? "#FFFFFF" : accent,
          }}
        >
          0{capIndex + 1}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold" style={{ color: accent }}>
          {cap.signalLabel}
        </span>
        <span className="font-mono text-[10.5px] font-semibold text-[#64748B] dark:text-slate-400">
          {cap.signalMetric}
        </span>
      </div>
    </button>
  );
}

export const ServiceSectionBand = memo(function ServiceSectionBand({
  service,
  index,
  isTablet,
  onSelectService,
  onNavigate,
}: ServiceSectionBandProps) {
  const reducedMotion = useReducedMotion();
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [scopeMode, setScopeMode] = useState<ScopeMode>("capability");
  const [hoverTechIdx, setHoverTechIdx] = useState<number | null>(null);

  const isTinted = index % 2 === 0;
  const visualOnLeft = !isTablet && index % 2 === 0;
  const activeCap = service.capabilities[activeCapIdx] ?? service.capabilities[0];

  const handleSelectCap = useCallback((idx: number) => {
    setActiveCapIdx(idx);
    setScopeMode("capability");
  }, []);

  function handleCtaClick(e: React.MouseEvent<HTMLAnchorElement>) {
    onSelectService(service.id);
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  const scopeTabs: { key: Exclude<ScopeMode, "capability">; label: string; icon: React.ReactNode }[] = [
    {
      key: "scope",
      label: "Scope",
      icon: <InfoOutlinedIcon sx={{ fontSize: 14, color: service.accent }} />,
    },
    {
      key: "deliverables",
      label: "Deliverables",
      icon: <LayersOutlinedIcon sx={{ fontSize: 14, color: service.accent }} />,
    },
    {
      key: "flow",
      label: "Delivery & Cases",
      icon: <RouteOutlinedIcon sx={{ fontSize: 14, color: service.accent }} />,
    },
  ];

  return (
    <section
      id={`service-${service.id}`}
      aria-labelledby={`service-heading-${service.id}`}
      className={`relative scroll-mt-[72px] py-12 lg:py-16 ${
        isTinted ? "bg-[var(--bg-subtle)]" : "bg-[var(--bg)]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(20px,3.5vw,48px)]">
        {/* Crisp Single-Row Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <Icon3D
              name={service.icon}
              size={36}
              bgGradient={service.accent}
              flat
            />
            <h2
              id={`service-heading-${service.id}`}
              className="font-display text-[clamp(24px,2.7vw,34px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white"
            >
              {service.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden text-[12px] font-medium text-[#64748B] lg:inline dark:text-slate-400">
              {service.milestone}
            </span>
            <motion.a
              href="/contact"
              onClick={handleCtaClick}
              whileHover={reducedMotion || isTablet ? undefined : { y: -1 }}
              whileTap={{ scale: 0.98 }}
              style={{ backgroundColor: service.accent }}
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 text-[13.5px] font-bold text-white shadow-xs transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <span>{service.ctaLabel}</span>
              <HoverArrow size={15} />
            </motion.a>
          </div>
        </header>

        {/* Single-Screen Synchronized Stage + Scoped Hover Display Card */}
        <div
          className={`mt-7 grid items-center gap-8 lg:gap-12 ${
            isTablet ? "grid-cols-1" : "grid-cols-12"
          }`}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`flex flex-col ${
              isTablet
                ? "order-1"
                : `col-span-5 ${visualOnLeft ? "order-1" : "order-2"}`
            }`}
          >
            <ServiceVisual
              service={service}
              activeCapIdx={activeCapIdx}
              onSelectCap={handleSelectCap}
            />
          </motion.div>

          <div
            onMouseLeave={isTablet ? undefined : () => setScopeMode("capability")}
            className={`flex flex-col justify-center ${
              isTablet
                ? "order-2"
                : `col-span-7 ${visualOnLeft ? "order-2" : "order-1"}`
            }`}
          >
            {/* Compact 3-Metric Strip */}
            <dl className="grid grid-cols-3 divide-x divide-[var(--border)] border-b border-[var(--border)] pb-3.5">
              {service.outcomes.map((outcome, oIdx) => (
                <div
                  key={outcome.label}
                  className={oIdx === 0 ? "pr-3" : "px-3.5"}
                >
                  <dt className="font-display text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F172A] dark:text-white">
                    {outcome.value}
                  </dt>
                  <dd className="mt-0.5 text-[11.5px] leading-snug text-[#64748B] dark:text-slate-400">
                    {outcome.label}
                  </dd>
                </div>
              ))}
            </dl>

            {/* 2x2 Crisp Capability Tiles */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                <span>Core Capabilities</span>
                <span className="font-medium normal-case tracking-normal">
                  {isTablet ? "Tap item to display below" : "Hover to inspect in scope card"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.capabilities.map((cap, capIndex) => (
                  <CapabilityTile
                    key={cap.id}
                    cap={cap}
                    capIndex={capIndex}
                    isActive={scopeMode === "capability" && capIndex === activeCapIdx}
                    isTablet={isTablet}
                    accent={service.accent}
                    accentSoft={service.accentSoft}
                    onInspect={() => {
                      setActiveCapIdx(capIndex);
                      setScopeMode("capability");
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Dedicated Hover Scope Display Card (Content-driven height) */}
            <div
              aria-live="polite"
              className="mt-3.5 rounded-[8px] bg-[var(--surface-solid)] p-5 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.10),0_2px_8px_-2px_rgba(15,23,42,0.05)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]"
            >
              <AnimatePresence mode="wait">
                {scopeMode === "capability" && (
                  <motion.div
                    key={`cap-${activeCap.id}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="grid h-5 w-5 place-items-center rounded-[4px] font-mono text-[10px] font-extrabold text-white"
                          style={{ backgroundColor: service.accent }}
                        >
                          0{activeCapIdx + 1}
                        </span>
                        <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                          {activeCap.title}
                        </span>
                      </div>
                      <span
                        className="rounded-[4px] px-2 py-0.5 font-mono text-[10.5px] font-bold"
                        style={{
                          backgroundColor: service.accentSoft,
                          color: service.accent,
                        }}
                      >
                        {activeCap.signalLabel} · {activeCap.signalMetric}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                      {activeCap.detail}
                    </p>
                  </motion.div>
                )}

                {scopeMode === "scope" && (
                  <motion.div
                    key="scope"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] dark:text-slate-400">
                        Practice Scope
                      </span>
                      <span
                        className="text-[11px] font-semibold"
                        style={{ color: service.accent }}
                      >
                        {service.engagementModel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#334155] dark:text-slate-300">
                      {service.overview}
                    </p>
                  </motion.div>
                )}

                {scopeMode === "deliverables" && (
                  <motion.div
                    key="deliverables"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] dark:text-slate-400">
                      What You Receive
                    </div>
                    <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                      {service.whatYouGet.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[12.5px] leading-snug text-[#1E293B] dark:text-slate-200"
                        >
                          <span
                            className="mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[2px] text-white"
                            style={{ backgroundColor: service.accent }}
                          >
                            <CheckIcon sx={{ fontSize: 10 }} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {scopeMode === "flow" && (
                  <motion.div
                    key="flow"
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.15 }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] dark:text-slate-400">
                        Delivery Cadence
                      </div>
                      <ol className="mt-2.5 space-y-2.5">
                        {service.deliverySteps.map((step) => (
                          <li
                            key={step.phase}
                            className="flex items-center justify-between gap-2.5 text-[12.5px] text-[#0F172A] dark:text-white"
                          >
                            <span className="flex items-center gap-2 font-semibold leading-snug">
                              <span
                                className="grid h-5 w-5 shrink-0 place-items-center rounded-[4px] font-mono text-[10px] font-extrabold"
                                style={{
                                  backgroundColor: service.accentSoft,
                                  color: service.accent,
                                }}
                              >
                                {step.phase}
                              </span>
                              <span>{step.title}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                              {step.duration}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="border-t border-[var(--border)] pt-3.5 sm:col-span-7 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                      <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B] dark:text-slate-400">
                        Ideal Use Cases
                      </div>
                      <div className="mt-2.5 space-y-2.5">
                        {service.industryCases.map((uc) => (
                          <div key={uc.sector} className="text-[12.5px] leading-[1.55]">
                            <span
                              className="font-bold"
                              style={{ color: service.accent }}
                            >
                              {uc.sector}:{" "}
                            </span>
                            <span className="text-[#475569] dark:text-slate-300">
                              {uc.scenario}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Scope Triggers + Compact Tooling Icons Row */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {scopeTabs.map((tab) => {
                  const active = scopeMode === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onMouseEnter={isTablet ? undefined : () => setScopeMode(tab.key)}
                      onFocus={() => setScopeMode(tab.key)}
                      onClick={() =>
                        setScopeMode((prev) =>
                          prev === tab.key ? "capability" : tab.key
                        )
                      }
                      aria-pressed={active}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 text-[12px] font-semibold transition-shadow ${
                        active
                          ? "bg-[var(--surface-solid)] text-[#0F172A] dark:text-white"
                          : "bg-[var(--surface-solid)] text-[#334155] shadow-[0_3px_10px_-3px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_6px_16px_-4px_rgba(15,23,42,0.12)] dark:text-slate-300 dark:shadow-[0_4px_12px_-3px_rgba(0,0,0,0.38)]"
                      }`}
                      style={
                        active
                          ? {
                              boxShadow: `0 6px 18px -6px rgba(15,23,42,0.14), 0 0 0 1.5px ${service.accent}`,
                            }
                          : undefined
                      }
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <ul
                aria-label={`${service.title} technologies`}
                className="flex items-center gap-1.5"
              >
                {service.builtWith.map((tech, tIdx) => (
                  <li
                    key={tech.label}
                    className="relative"
                    onMouseEnter={() => setHoverTechIdx(tIdx)}
                    onMouseLeave={() => setHoverTechIdx(null)}
                  >
                    <button
                      type="button"
                      onFocus={() => setHoverTechIdx(tIdx)}
                      onBlur={() => setHoverTechIdx(null)}
                      aria-label={tech.label}
                      className="grid h-7 w-7 cursor-default place-items-center rounded-[4px] bg-[var(--surface-solid)] p-1 shadow-[0_3px_10px_-3px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-[0_6px_16px_-4px_rgba(15,23,42,0.14)] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:shadow-[0_4px_12px_-3px_rgba(0,0,0,0.38)]"
                    >
                      <TechLogo id={tech.logo} className="h-4 w-4" />
                    </button>

                    <AnimatePresence>
                      {hoverTechIdx === tIdx && (
                        <motion.span
                          role="tooltip"
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.12 }}
                          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-[#0F172A] px-2 py-0.5 text-[10.5px] font-semibold text-white shadow-sm dark:bg-slate-800"
                        >
                          {tech.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
