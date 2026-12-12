import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../components/ui/HoverArrow";
import type { PageView } from "../../components/store/useAppStore";
import Platform3DScene from "./Platform3DScene";
import type { Platform3DVariant } from "./Platform3DCore";

/** Smooth scroll-triggered reveal wrapper respecting prefers-reduced-motion */
export function PlatformReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Interactive liquid-glass spotlight card with pointer glow & spring hover lift */
export function PlatformSpotlightCard({
  children,
  className = "",
  onClick,
  asButton = false,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  asButton?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement & HTMLButtonElement>(null);
  const rafRef = useRef<number>(0);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el || rafRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - rect.left}px`);
      el.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  }

  const baseClass = `glass-spotlight relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 ${className}`;

  if (asButton) {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        className={baseClass}
      >
        {children}
      </button>
    );
  }

  return (
    <div ref={cardRef} onClick={onClick} onMouseMove={handleMouseMove} className={baseClass}>
      {children}
    </div>
  );
}

/**
 * Interactive Hero Stage with mouse-reactive 3D perspective tilt
 * AND built-in "Live Console" <-> "3D Architecture" view switcher!
 */
export function PlatformHeroStage({
  variant,
  consoleLabel = "Live Console",
  meshLabel = "3D Topology",
  height3DClass = "h-[380px]",
  enableTilt = true,
  children,
}: {
  variant: Platform3DVariant;
  consoleLabel?: string;
  meshLabel?: string;
  height3DClass?: string;
  enableTilt?: boolean;
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<"console" | "3d">("console");
  const stageRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  function handlePointerMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion || !enableTilt || mode === "3d" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-ny * 5.5);
    rawRotateY.set(nx * 6.5);
  }

  function handlePointerLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <div className="relative" style={{ perspective: 1200 }}>
      {/* Ambient Halo Glow behind stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.18)_0%,rgba(13,148,136,0.12)_45%,transparent_75%)] blur-xl"
      />

      {/* Mode Switcher Bar (Live Console vs Interactive 3D) */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#475569] dark:text-slate-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Interactive Product Preview
        </span>

        <div
          role="tablist"
          aria-label="Hero visualization mode"
          className="liquid-glass-chip inline-flex items-center gap-1 rounded-full p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "console"}
            onClick={() => setMode("console")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold transition-all ${
              mode === "console"
                ? "bg-[#1D4ED8] text-white shadow-xs"
                : "text-[#334155] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <DashboardCustomizeOutlinedIcon sx={{ fontSize: 13 }} />
            <span>{consoleLabel}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "3d"}
            onClick={() => {
              rawRotateX.set(0);
              rawRotateY.set(0);
              setMode("3d");
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold transition-all ${
              mode === "3d"
                ? "bg-[#0F766E] text-white shadow-xs"
                : "text-[#334155] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <ViewInArOutlinedIcon sx={{ fontSize: 14 }} />
            <span>{meshLabel}</span>
          </button>
        </div>
      </div>

      <motion.div
        ref={stageRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        style={
          reducedMotion || !enableTilt
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
      >
        <AnimatePresence mode="wait">
          {mode === "console" ? (
            <motion.div
              key="console"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.22 }}
            >
              {children}
            </motion.div>
          ) : (
            <motion.div
              key="3d"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-3 shadow-[0_24px_64px_-20px_rgba(11,37,69,0.58)]"
            >
              <Platform3DScene variant={variant} heightClass={height3DClass} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

interface PlatformProductEntry {
  page: PageView;
  href: string;
  name: string;
  badge: string;
  tagline: string;
  accent: string;
}

const PLATFORM_SUITE_ITEMS: PlatformProductEntry[] = [
  {
    page: "medisys",
    href: "/platform/medisys",
    name: "MEDISYS™",
    badge: "Hospital OS",
    tagline: "10-module connected hospital & clinical EMR platform",
    accent: "#1D4ED8",
  },
  {
    page: "clinicpro",
    href: "/platform/clinicpro",
    name: "ClinicPro",
    badge: "Clinic OS",
    tagline: "Specialty GP, dental & multi-branch clinic operations",
    accent: "#0F766E",
  },
  {
    page: "nexdrift",
    href: "/platform/nexdrift",
    name: "NexDrift",
    badge: "Drift Assurance",
    tagline: "Signed Golden States, drift detection & audit chain",
    accent: "#1D4ED8",
  },
  {
    page: "organnest",
    href: "/platform/organnest",
    name: "OrganNest",
    badge: "Agri-Commerce",
    tagline: "Direct farmers-to-consumers digital marketplace",
    accent: "#0F766E",
  },
  {
    page: "biogate",
    href: "/platform/biogate",
    name: "BIOGATE 2035",
    badge: "Biosecurity AI",
    tagline: "Contactless multi-modal airport biosecurity & Digital Twin",
    accent: "#1D4ED8",
  },
];

/**
 * Cohesive Enterprise Closing CTA + Cross-Platform Suite Explorer Dock
 */
export function PlatformClosingSuite({
  currentPage,
  eyebrow = "Take the Next Step",
  title,
  primaryCta,
  secondaryCta = "Explore Other Products",
  onNavigate,
}: {
  currentPage: PageView;
  eyebrow?: string;
  title: string;
  primaryCta: string;
  secondaryCta?: string;
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const peerPlatforms = PLATFORM_SUITE_ITEMS.filter((item) => item.page !== currentPage);

  function handleContactClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  function handleExploreProductsClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("home", "#pulseneX");
  }

  return (
    <section className="relative bg-white py-14 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1320px] space-y-8 px-[clamp(20px,3.5vw,48px)]">
        {/* Cross-Platform Suite Explorer */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[11.5px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              AIOM Platform Ecosystem · Continue Exploring
            </div>
            <span className="text-[12px] font-medium text-[#64748B] dark:text-slate-400">
              5 Enterprise & Industry Platforms
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {peerPlatforms.map((item) => (
              <PlatformSpotlightCard
                key={item.page}
                className="liquid-glass group rounded-xl p-4"
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (!onNavigate) return;
                    e.preventDefault();
                    onNavigate(item.page);
                  }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.06em] text-white uppercase"
                        style={{ backgroundColor: item.accent }}
                      >
                        {item.badge}
                      </span>
                      <ArrowForwardIcon
                        sx={{ fontSize: 15 }}
                        className="text-[#64748B] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1D4ED8]"
                      />
                    </div>
                    <div className="mt-2.5 font-display text-[16px] font-extrabold text-[#0F172A] dark:text-white">
                      {item.name}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-snug text-[#475569] dark:text-slate-300">
                      {item.tagline}
                    </p>
                  </div>
                </a>
              </PlatformSpotlightCard>
            ))}
          </div>
        </div>

        {/* Signature "Take the Next Step" Conversion Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] px-6 py-7 text-white shadow-[0_24px_54px_-18px_rgba(11,37,69,0.55)] sm:px-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#38BDF8]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#2DD4BF]/20 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold tracking-[0.14em] text-[#5EEAD4] uppercase">
                {eyebrow}
              </div>
              <h2 className="mt-1.5 font-display text-[clamp(24px,2.7vw,36px)] leading-[1.12] font-extrabold tracking-[-0.025em] text-white">
                {title}
              </h2>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/contact"
                onClick={handleContactClick}
                className="platform-keep-white shimmer-btn group relative inline-flex min-h-[46px] items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 font-display text-[14px] font-bold whitespace-nowrap text-[#0B2545] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>{primaryCta}</span>
                <HoverArrow size={15} />
              </a>
              <a
                href="/#pulseneX"
                onClick={handleExploreProductsClick}
                className="platform-dark-glass group inline-flex min-h-[46px] items-center justify-center gap-0 rounded-full border border-white/25 bg-white/10 px-5 text-[13.5px] font-semibold whitespace-nowrap text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:gap-2 hover:border-white/45 hover:bg-white/20"
              >
                <span>{secondaryCta}</span>
                <span className="inline-flex max-w-0 items-center overflow-hidden opacity-0 transition-all duration-200 group-hover:max-w-[20px] group-hover:opacity-100">
                  <TrendingUpIcon
                    sx={{ fontSize: 17 }}
                    className="-translate-x-1 translate-y-0.5 transition-transform duration-200 group-hover:translate-x-0 group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
