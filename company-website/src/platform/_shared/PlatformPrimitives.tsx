import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { assetUrl } from "../../components/data/siteData";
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
  {
    page: "campusx",
    href: "/platform/campus-x",
    name: "Campus-X",
    badge: "Smart Campus",
    tagline: "Complete student lifecycle, academics, placements & alumni OS",
    accent: "#6D28D9",
  },
  {
    page: "emplos",
    href: "/platform/emplos",
    name: "EmplOS™",
    badge: "AI Workforce",
    tagline: "AI-powered HR, attendance, multi-country payroll & finance BI",
    accent: "#0F766E",
  },
];

/**
 * Home & MEDISYS-matched eyebrow pill with unique leading outlined icon.
 */
export function PlatformEyebrowPill({
  icon,
  label,
  compact = false,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100 ${
        compact
          ? "gap-1.5 px-3 py-1 text-[10.5px]"
          : "gap-2 px-3.5 py-1.5 text-[11.5px]"
      } ${className}`}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

/**
 * Tactile glossy gradient icon tile matching MedisysHeroVisual & MedisysIconBadge.
 */
export function PlatformIconTile({
  children,
  color,
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-7 w-7 rounded-[8px]"
      : size === "lg"
        ? "h-10 w-10 rounded-[10px]"
        : "h-9 w-9 rounded-[9px]";

  return (
    <span
      className={`grid shrink-0 place-items-center text-white ${dims} ${className}`}
      style={{
        background: `linear-gradient(145deg, ${color} 0%, ${color}DC 100%)`,
        boxShadow: `0 6px 14px -4px ${color}55, inset 0 1.5px 1px rgba(255,255,255,0.42), inset 0 -2px 4px rgba(0,0,0,0.18)`,
      }}
    >
      {children}
    </span>
  );
}

/**
 * Spring-animated segmented pill tab bar matching MedisysSegmentedTabs.
 */
export function PlatformSegmentedTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  layoutId,
  ariaLabel,
  compact = false,
}: {
  tabs: readonly { id: T; label: string; accent?: string }[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  ariaLabel: string;
  compact?: boolean;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#CBD5E1]/75 bg-[var(--surface-solid)] p-1 shadow-[0_4px_18px_-6px_rgba(15,23,42,0.10)] dark:border-slate-700/80 dark:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.5)]"
    >
      {tabs.map((tab) => {
        const isSelected = activeId === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(tab.id)}
            className={`relative cursor-pointer rounded-full font-display font-bold transition-colors ${
              compact ? "px-3 py-1.5 text-[11.5px]" : "px-4 py-2 text-[12.5px]"
            } ${
              isSelected
                ? "text-white"
                : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="absolute inset-0 rounded-full shadow-xs"
                style={{
                  background: tab.accent
                    ? `linear-gradient(135deg, ${tab.accent} 0%, ${tab.accent}DD 100%)`
                    : "linear-gradient(90deg, #1D4ED8 0%, #0F766E 100%)",
                }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Cohesive Closing CTA with an interactive liquid-glass product explorer dropdown.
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
  const reducedMotion = useReducedMotion();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [placement, setPlacement] = useState<"top" | "bottom">("top");
  const [menuMaxHeight, setMenuMaxHeight] = useState<number>(460);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const peerPlatforms = PLATFORM_SUITE_ITEMS.filter((item) => item.page !== currentPage);

  const computePlacement = useCallback(() => {
    const el = dropdownRef.current;
    if (!el || typeof window === "undefined") return;
    const rect = el.getBoundingClientRect();
    const navbarClearance = 84;
    const bottomClearance = 16;
    const spaceAbove = Math.max(0, rect.top - navbarClearance);
    const spaceBelow = Math.max(0, window.innerHeight - rect.bottom - bottomClearance);
    const desiredHeight = window.innerWidth < 640 ? 420 : 340;

    if (spaceBelow >= desiredHeight || (spaceBelow > spaceAbove && spaceAbove < 300)) {
      setPlacement("bottom");
      setMenuMaxHeight(Math.max(220, Math.min(480, spaceBelow)));
    } else {
      setPlacement("top");
      setMenuMaxHeight(Math.max(220, Math.min(480, spaceAbove)));
    }
  }, []);

  useEffect(() => {
    if (!exploreOpen) return;
    computePlacement();

    let rafId = 0;
    const onViewportChange = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computePlacement();
      });
    };

    function handlePointerDown(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setExploreOpen(false);
    }

    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [exploreOpen, computePlacement]);

  function handleContactClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  return (
    <section
      data-sr-skip="true"
      className={`relative border-t border-[#CBD5E1]/65 bg-white py-14 dark:border-slate-800/80 dark:bg-[var(--bg)] ${
        exploreOpen ? "z-40" : "z-10"
      }`}
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(20px,3.5vw,48px)]">
        {/* Clean Dark Conversion Banner (overflow visible for liquid-glass dropdown) */}
        <div className="relative rounded-[14px] border border-white/15 bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] px-6 py-7 text-white shadow-xl">
          <div className="relative z-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] font-semibold text-[#5EEAD4]">
                {eyebrow}
              </div>
              <h2 className="mt-1 font-display text-[clamp(20px,2.05vw,28px)] leading-[1.15] font-bold tracking-[-0.025em] text-white lg:whitespace-nowrap">
                {title}
              </h2>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={assetUrl("/contact")}
                onClick={handleContactClick}
                className="platform-keep-white inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 font-display text-[14px] font-bold whitespace-nowrap text-[#0B2545] shadow-md transition-colors hover:bg-slate-100"
              >
                {primaryCta}
              </a>

              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  aria-expanded={exploreOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    if (!exploreOpen) computePlacement();
                    setExploreOpen((prev) => !prev);
                  }}
                  className="platform-dark-glass inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 text-[13.5px] font-semibold whitespace-nowrap text-white backdrop-blur-md transition-all hover:border-white/55 hover:bg-white/20 sm:w-auto"
                >
                  <span>{secondaryCta}</span>
                  <ExpandMoreRoundedIcon
                    sx={{ fontSize: 18 }}
                    className={`transition-transform duration-200 ${
                      exploreOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {exploreOpen && (
                    <motion.div
                      role="menu"
                      aria-label="AIOM Platform Products"
                      initial={
                        reducedMotion
                          ? false
                          : {
                              opacity: 0,
                              y: placement === "top" ? 10 : -10,
                              scale: 0.96,
                            }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        reducedMotion
                          ? undefined
                          : {
                              opacity: 0,
                              y: placement === "top" ? 8 : -8,
                              scale: 0.97,
                            }
                      }
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      style={{ maxHeight: menuMaxHeight }}
                      className={`absolute right-0 left-0 z-50 overflow-y-auto rounded-[14px] border border-white/65 bg-white/88 p-3 text-[#0F172A] shadow-[0_28px_68px_-16px_rgba(11,37,69,0.42),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-2xl backdrop-saturate-150 sm:left-auto sm:w-[460px] dark:border-white/18 dark:bg-slate-900/88 dark:text-white dark:shadow-[0_28px_68px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)] ${
                        placement === "top"
                          ? "bottom-full mb-3 origin-bottom"
                          : "top-full mt-3 origin-top"
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
                        <span className="font-display text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F766E] dark:text-teal-300">
                          AIOM Platform Ecosystem
                        </span>
                        <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                          {peerPlatforms.length} products
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {peerPlatforms.map((item) => (
                          <a
                            key={item.page}
                            role="menuitem"
                            href={assetUrl(item.href)}
                            onClick={(e) => {
                              setExploreOpen(false);
                              if (!onNavigate) return;
                              e.preventDefault();
                              onNavigate(item.page);
                            }}
                            className="group flex flex-col justify-between rounded-xl border border-white/60 bg-white/60 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:bg-white/95 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-sky-400/40 dark:hover:bg-white/[0.12]"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className="inline-block rounded-md px-2 py-0.5 text-[10px] font-bold text-white"
                                  style={{ backgroundColor: item.accent }}
                                >
                                  {item.badge}
                                </span>
                                <ArrowForwardRoundedIcon
                                  sx={{ fontSize: 14 }}
                                  className="text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#1D4ED8] dark:group-hover:text-sky-300"
                                  aria-hidden="true"
                                />
                              </div>
                              <div className="mt-2 font-display text-[14px] font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-sky-300">
                                {item.name}
                              </div>
                              <p className="mt-0.5 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                                {item.tagline}
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
