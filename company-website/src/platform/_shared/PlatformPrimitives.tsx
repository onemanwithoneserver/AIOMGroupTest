import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { PageView } from "../../components/store/useAppStore";
import Platform3DScene from "./Platform3DScene";
import type { Platform3DVariant } from "./Platform3DCore";

/**
 * Clean container wrapper — avoids generic scroll-triggered fade-ups on static text/cards
 * so information remains immediately scannable as visitors navigate.
 */
export function PlatformReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

/**
 * Restrained architectural surface card (solid surface, crisp 1px border, subtle hover border shift).
 */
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
  const baseClass = `rounded-xl border border-[#E1E9F5] bg-white transition-colors duration-200 hover:border-[#1D4ED8]/45 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-400/45 ${className}`;

  if (asButton) {
    return (
      <button type="button" onClick={onClick} className={baseClass}>
        {children}
      </button>
    );
  }

  return (
    <div onClick={onClick} className={baseClass}>
      {children}
    </div>
  );
}

/**
 * Interactive Hero Stage with mouse-reactive perspective tilt and
 * Live Console <-> 3D Architecture mode switcher (with Animate.css feedback).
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
    rawRotateX.set(-ny * 4.5);
    rawRotateY.set(nx * 5.5);
  }

  function handlePointerLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <div className="relative" style={{ perspective: 1200 }}>
      {/* Clean Mode Switcher Bar (Live Console vs Interactive 3D) */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-[12px] font-semibold text-[#475569] dark:text-slate-300">
          Product preview
        </span>

        <div
          role="tablist"
          aria-label="Hero visualization mode"
          className="inline-flex items-center gap-1 rounded-full border border-[#DCE7F6] bg-white p-0.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "console"}
            onClick={() => setMode("console")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors ${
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
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors ${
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
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={reducedMotion ? "" : "animate__animated animate__fadeIn"}
            >
              {children}
            </motion.div>
          ) : (
            <motion.div
              key="3d"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-3 shadow-[0_24px_56px_-20px_rgba(11,37,69,0.52)] ${
                reducedMotion ? "" : "animate__animated animate__fadeIn"
              }`}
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
    tagline: "10-module connected hospital and clinical EMR platform",
    accent: "#1D4ED8",
  },
  {
    page: "clinicpro",
    href: "/platform/clinicpro",
    name: "ClinicPro",
    badge: "Clinic OS",
    tagline: "Specialty GP, dental, and multi-branch clinic operations",
    accent: "#0F766E",
  },
  {
    page: "nexdrift",
    href: "/platform/nexdrift",
    name: "NexDrift",
    badge: "Drift Assurance",
    tagline: "Signed Golden States, drift detection, and audit chain",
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
    tagline: "Contactless multi-modal airport biosecurity and Digital Twin",
    accent: "#1D4ED8",
  },
];

/**
 * Cohesive Closing CTA + Peer Platform Directory (restraint-aligned, crisp white explorer cards).
 */
export function PlatformClosingSuite({
  currentPage,
  eyebrow = "Next step",
  title,
  primaryCta,
  secondaryCta = "Explore other platforms",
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
        {/* Peer Platforms Directory */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
              AIOM Platform Ecosystem
            </h3>
            <span className="text-[12.5px] font-medium text-[#475569] dark:text-slate-400">
              5 enterprise and industry platforms
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {peerPlatforms.map((item) => (
              <a
                key={item.page}
                href={item.href}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate(item.page);
                }}
                className="group flex flex-col justify-between rounded-xl border border-[#E1E9F5] bg-[#F7FAFE]/75 p-4 transition-colors duration-200 hover:border-[#1D4ED8]/45 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-400/45"
              >
                <div>
                  <span
                    className="inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.badge}
                  </span>
                  <div className="mt-2.5 font-display text-[16px] font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-sky-300">
                    {item.name}
                  </div>
                  <p className="mt-1 text-[13px] leading-snug text-[#475569] dark:text-slate-300">
                    {item.tagline}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Clean Dark Conversion Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] px-6 py-7 text-white shadow-xl sm:px-9">
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] font-semibold text-[#5EEAD4]">
                {eyebrow}
              </div>
              <h2 className="mt-1 font-display text-[clamp(24px,2.7vw,34px)] leading-[1.15] font-extrabold tracking-[-0.025em] text-white">
                {title}
              </h2>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/contact"
                onClick={handleContactClick}
                className="platform-keep-white inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 font-display text-[14px] font-bold whitespace-nowrap text-[#0B2545] shadow-md transition-colors hover:bg-slate-100"
              >
                {primaryCta}
              </a>
              <a
                href="/#pulseneX"
                onClick={handleExploreProductsClick}
                className="platform-dark-glass inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 text-[13.5px] font-semibold whitespace-nowrap text-white backdrop-blur-md transition-colors hover:border-white/55 hover:bg-white/20"
              >
                {secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
