import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { assetUrl } from "../../components/data/siteData";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import FloatingTechStack from "../../components/three/FloatingTechStack";
import { serviceCatalog } from "../serviceCatalog";

const SERVICE_TO_ORBIT_KEY: Record<ServiceId, string> = {
  software: "it",
  ai: "ai",
  cloud: "cloud",
  mobile: "healthcare",
  web: "it",
  uiux: "healthcare",
  cybersecurity: "biosecurity",
  data: "ai",
};

export default function ServicesHeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgUid = useId().replace(/:/g, "");
  const reducedMotion = useReducedMotion();

  const theme = useAppStore((s) => s.theme);
  const selectedServiceId = useAppStore((s) => s.selectedServiceId);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);

  const [isVisible, setIsVisible] = useState(true);
  const [isHoveringStage, setIsHoveringStage] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 190, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 190, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const activeIdx = Math.max(
    0,
    serviceCatalog.findIndex((s) => s.id === selectedServiceId)
  );
  const activeService = serviceCatalog[activeIdx] ?? serviceCatalog[0];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isHoveringStage || reducedMotion) return;
    const timer = window.setInterval(() => {
      const current = useAppStore.getState().selectedServiceId;
      const idx = serviceCatalog.findIndex((s) => s.id === current);
      const next = serviceCatalog[(idx + 1) % serviceCatalog.length];
      if (next) setSelectedServiceId(next.id);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isVisible, isHoveringStage, reducedMotion, setSelectedServiceId]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
  }

  function handlePointerLeave() {
    setIsHoveringStage(false);
    mx.set(0);
    my.set(0);
  }

  function jumpToServiceSection(id: ServiceId) {
    setSelectedServiceId(id);
    document
      .getElementById(`service-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const sideSilverId = `svcSideSilver-${svgUid}`;
  const sideGlassId = `svcSideGlass-${svgUid}`;
  const topDiscId = `svcTopDisc-${svgUid}`;
  const discGlowId = `svcDiscGlow-${svgUid}`;
  const blur6Id = `svcBlur6-${svgUid}`;
  const blur14Id = `svcBlur14-${svgUid}`;

  const progressStart = activeIdx / serviceCatalog.length;
  const progressEnd = (activeIdx + 1) / serviceCatalog.length;

  return (
    <div
      ref={stageRef}
      style={{ ["--stage-accent" as string]: activeService.color }}
      className="relative mx-auto flex w-[320px] flex-col sm:w-[460px] lg:w-[540px]"
    >
      {/* Top Luxury Callout Card with Animated Border Pointer */}
      <div className="relative z-20 mx-auto mb-5 w-full max-w-[460px]">
        <div className="liquid-glass-card relative flex min-h-[76px] items-center overflow-hidden rounded-[8px] px-4 pt-3 pb-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative z-10 flex w-full items-start justify-between gap-3"
              aria-live="polite"
            >
              <div className="min-w-0 flex-1 text-left">
                <div className="font-display text-[14.5px] font-bold leading-tight text-[var(--text)] sm:text-[15.5px]">
                  {activeService.indexLabel} · {activeService.title}
                </div>
                <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[var(--text-muted)] sm:text-[13px]">
                  {activeService.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpToServiceSection(activeService.id)}
                className="liquid-glass-chip shrink-0 cursor-pointer rounded-[4px] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-transform hover:scale-105 sm:text-[10.5px]"
                style={{
                  color:
                    theme === "dark"
                      ? activeService.accentLight
                      : activeService.color,
                }}
              >
                Inspect ↓
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        <svg
          viewBox="0 0 460 22"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[16px] left-0 z-20 h-[22px] w-full overflow-visible"
        >
          <path
            d="M 215 4 L 245 4 L 245 6 L 231 18 Q 230 19 229 18 L 215 6 Z"
            className="fill-[#F6FAFF] dark:fill-[#121D3A]"
          />
          <path
            d="M 1 -2 Q 1 6 9 6 L 215 6 L 229 18 Q 230 19 231 18 L 245 6 L 451 6 Q 459 6 459 -2"
            fill="none"
            className="stroke-[#D7E3F4] dark:stroke-white/20"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <motion.path
            key={`svc-progress-${activeService.id}`}
            d="M 1 -2 Q 1 6 9 6 L 215 6 L 229 18 Q 230 19 231 18 L 245 6 L 451 6 Q 459 6 459 -2"
            fill="none"
            stroke={activeService.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: progressStart }}
            animate={{ pathLength: progressEnd }}
            transition={{ duration: 5.5, ease: "linear" }}
            style={{
              filter: `drop-shadow(0 0 8px ${activeService.color})`,
            }}
          />
        </svg>
      </div>

      {/* 3D Interactive Stage: Pedestal + Specialist Robot + Playable Orbiting Tech Orbs */}
      <div
        onPointerEnter={() => setIsHoveringStage(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 1100 }}
        className="relative aspect-[540/490] w-full select-none"
      >
        {/* Two-Tier White Glass Pedestal */}
        <svg
          viewBox="0 0 640 250"
          role="img"
          aria-label="Glass showcase pedestal"
          className="pointer-events-none absolute inset-x-0 bottom-[10.5%] z-[2] h-auto w-full overflow-visible"
        >
          <defs>
            <linearGradient id={sideSilverId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F4F7FC" />
              <stop offset="1" stopColor="#B4C0D6" />
            </linearGradient>
            <linearGradient id={sideGlassId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#CFD9EB" />
            </linearGradient>
            <radialGradient id={topDiscId} cx="50%" cy="45%" r="60%">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#E4EBF7" />
            </radialGradient>
            <radialGradient id={discGlowId} cx="50%" cy="50%" r="50%">
              <stop
                offset="0"
                stopColor={activeService.color}
                stopOpacity="0.34"
              />
              <stop
                offset="1"
                stopColor={activeService.color}
                stopOpacity="0"
              />
            </radialGradient>
            <filter
              id={blur6Id}
              x="-20%"
              y="-80%"
              width="140%"
              height="260%"
            >
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter
              id={blur14Id}
              x="-20%"
              y="-120%"
              width="140%"
              height="340%"
            >
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          <ellipse
            cx="320"
            cy="208"
            rx="260"
            ry="26"
            fill="#1E2A5A"
            opacity="0.14"
            filter={`url(#${blur14Id})`}
          />
          <ellipse
            cx="320"
            cy="196"
            rx="215"
            ry="28"
            fill={activeService.color}
            opacity="0.24"
            filter={`url(#${blur14Id})`}
          />

          <path
            d="M 90 150 L 90 182 A 230 48 0 0 0 550 182 L 550 150 Z"
            fill={`url(#${sideSilverId})`}
          />
          <ellipse
            cx="320"
            cy="150"
            rx="230"
            ry="48"
            fill={`url(#${topDiscId})`}
            stroke="#D3DBEA"
            strokeWidth="1.5"
          />
          <ellipse
            cx="320"
            cy="150"
            rx="206"
            ry="42"
            fill="none"
            stroke={activeService.color}
            strokeWidth="5"
            opacity="0.4"
            filter={`url(#${blur6Id})`}
          />
          <ellipse
            cx="320"
            cy="150"
            rx="206"
            ry="42"
            fill="none"
            stroke={activeService.color}
            strokeWidth="1.8"
            opacity="0.82"
          />

          <path
            d="M 150 118 L 150 142 A 170 36 0 0 0 490 142 L 490 118 Z"
            fill={`url(#${sideGlassId})`}
          />
          <ellipse
            cx="320"
            cy="118"
            rx="170"
            ry="36"
            fill={`url(#${topDiscId})`}
            stroke="#D3DBEA"
            strokeWidth="1.5"
          />
          <ellipse
            cx="320"
            cy="118"
            rx="170"
            ry="36"
            fill={`url(#${discGlowId})`}
          />
          <ellipse
            cx="320"
            cy="118"
            rx="166"
            ry="34"
            fill="none"
            stroke={activeService.color}
            strokeWidth="2.4"
          />
          <ellipse
            cx="320"
            cy="118"
            rx="116"
            ry="23"
            fill="none"
            stroke={activeService.color}
            strokeWidth="1.4"
            className="pedestal-ring-ripple"
          />
        </svg>

        {/* Specialist Robot Standing on Pedestal */}
        <motion.div
          role="button"
          tabIndex={0}
          onClick={() => jumpToServiceSection(activeService.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              jumpToServiceSection(activeService.id);
            }
          }}
          aria-label={`Jump to ${activeService.title} section`}
          style={{
            rotateX: reducedMotion ? 0 : rotateX,
            rotateY: reducedMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[25%] left-[16%] z-10 flex h-[74%] w-[68%] cursor-pointer items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeService.id}
              src={assetUrl(activeService.robotImage)}
              alt={`${activeService.title} AIOM specialist`}
              width={800}
              height={800}
              draggable={false}
              initial={{ opacity: 0, scale: 0.9, y: 12, filter: "blur(5px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.92, y: -8, filter: "blur(4px)" }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 24,
                opacity: { duration: 0.25 },
              }}
              className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(30,41,90,0.2)]"
            />
          </AnimatePresence>
        </motion.div>

        {/* Continuously Orbiting Playable Real-Logo Tech Orbs Across Robot */}
        <FloatingTechStack
          robotId={SERVICE_TO_ORBIT_KEY[activeService.id]}
          accentColor={activeService.color}
          theme={theme}
          reducedMotion={reducedMotion}
        />

        {/* Bottom Interactive Preview Selector */}
        <div
          aria-label="Preview service discipline"
          className="liquid-glass-pill absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full p-1.5"
        >
          {serviceCatalog.map((svc) => {
            const isSelected = svc.id === activeService.id;
            return (
              <motion.button
                key={svc.id}
                type="button"
                layout
                onClick={() => jumpToServiceSection(svc.id)}
                onMouseEnter={() => setSelectedServiceId(svc.id)}
                aria-label={`Jump to ${svc.title}`}
                whileHover={reducedMotion ? undefined : { scale: isSelected ? 1.03 : 1.2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 26 }}
                className={`relative z-10 inline-flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center rounded-full text-[12px] font-bold sm:min-h-[36px] sm:min-w-[36px] ${
                  isSelected ? "px-3.5" : "px-1"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="servicesHeroActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    style={{
                      borderColor: svc.color,
                      background:
                        theme === "dark"
                          ? `${svc.color}28`
                          : "rgba(255,255,255,0.95)",
                    }}
                    className="absolute inset-0 rounded-full border-[1.5px]"
                    aria-hidden="true"
                  />
                )}
                {isSelected ? (
                  <span
                    className="relative z-10 whitespace-nowrap"
                    style={{
                      color: theme === "dark" ? svc.accentLight : svc.color,
                    }}
                  >
                    {svc.shortLabel}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-[16px] w-[16px] shrink-0 rounded-full sm:h-[18px] sm:w-[18px]"
                    style={{
                      backgroundColor: svc.color,
                      boxShadow: "0 0 0 2px rgba(255,255,255,0.9)",
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
