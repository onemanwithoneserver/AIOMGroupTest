import { useRef } from "react";
import { motion } from "motion/react";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { PageView } from "../../components/store/useAppStore";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { usePlatformHeroEntrance } from "./usePlatformHeroEntrance";

export interface PlatformHeroStandardItem {
  title: string;
  detail: string;
}

export interface PlatformHeroAction {
  label: string;
  href?: string;
  navigatePage?: PageView;
  navigateHash?: string;
  scrollToId?: string;
}

export type PlatformHeroBackdrop =
  | "medisys-pulse"
  | "clinicpro-soft"
  | "nexdrift-matrix"
  | "organnest-organic"
  | "biogate-radar";

export interface PlatformHeroTemplateProps {
  sectionId: string;
  staggerClass: string;
  productLabel: string;
  platformsHash?: string;
  backdrop?: PlatformHeroBackdrop;
  eyebrow: string;
  eyebrowIcon: React.ReactNode;
  eyebrowIconBg?: string;
  headlineTop: string;
  headlineAccent: string;
  accentGradient?: string;
  ctaGradient?: string;
  glowTopClass?: string;
  glowBottomClass?: string;
  subtitle: string;
  primaryAction: PlatformHeroAction;
  secondaryAction: PlatformHeroAction;
  standards: PlatformHeroStandardItem[];
  visual: React.ReactNode;
  onNavigate?: (page: PageView, hash?: string) => void;
}

function handleActionClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  action: PlatformHeroAction,
  reducedMotion: boolean,
  onNavigate?: (page: PageView, hash?: string) => void
) {
  if (action.scrollToId) {
    e.preventDefault();
    document
      .getElementById(action.scrollToId)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    return;
  }
  if (action.navigatePage && onNavigate) {
    e.preventDefault();
    onNavigate(action.navigatePage, action.navigateHash);
  }
}

function HeroBackdropDecoration({
  backdrop = "medisys-pulse",
}: {
  backdrop?: PlatformHeroBackdrop;
}) {
  if (backdrop === "nexdrift-matrix") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-45 dark:opacity-35"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(rgba(29,78,216,0.22) 1.25px, transparent 1.25px)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>
    );
  }
  if (backdrop === "organnest-organic") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35 dark:opacity-20"
        preserveAspectRatio="none"
      >
        <path
          d="M-40,390 C220,280 420,460 720,330 C960,225 1100,320 1260,240"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <path
          d="M-60,440 C260,340 520,500 840,380 C1020,310 1120,370 1260,310"
          fill="none"
          stroke="#0F766E"
          strokeWidth="1.2"
          strokeDasharray="3 7"
        />
      </svg>
    );
  }
  if (backdrop === "biogate-radar") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-140px] top-[-90px] h-[540px] w-[540px] rounded-full border border-[#0284C7]/15 dark:border-sky-400/15"
      >
        <div className="absolute inset-12 rounded-full border border-dashed border-[#0D9488]/18 dark:border-teal-400/15" />
        <div className="absolute inset-24 rounded-full border border-[#38BDF8]/18 dark:border-sky-400/15" />
      </div>
    );
  }
  if (backdrop === "clinicpro-soft") {
    return (
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 opacity-75"
      />
    );
  }
  return (
    <div
      className="hero-grid pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}

export function PlatformHeroDesktop({
  sectionId,
  staggerClass,
  productLabel,
  platformsHash = "#products",
  backdrop = "medisys-pulse",
  eyebrow,
  eyebrowIcon,
  eyebrowIconBg = "#1D4ED8",
  headlineTop,
  headlineAccent,
  accentGradient = "linear-gradient(90deg,#1D4ED8,#0D9488)",
  ctaGradient = "linear-gradient(90deg,#1D4ED8 0%,#0F766E 100%)",
  glowTopClass = "bg-[#38BDF8]/18",
  glowBottomClass = "bg-[#2DD4BF]/16",
  subtitle,
  primaryAction,
  secondaryAction,
  standards,
  visual,
  onNavigate,
}: PlatformHeroTemplateProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  usePlatformHeroEntrance(heroRef, `.${staggerClass}`);

  return (
    <section
      ref={heroRef}
      id={sectionId}
      className="hero-surface relative overflow-hidden pt-32 pb-16"
    >
      <HeroBackdropDecoration backdrop={backdrop} />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-12 h-80 w-80 rounded-full blur-3xl ${glowTopClass}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-8 bottom-0 h-80 w-80 rounded-full blur-3xl ${glowBottomClass}`}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <nav
          aria-label="Breadcrumb"
          className={`${staggerClass} mb-4 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]`}
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/${platformsHash}`}
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home", platformsHash);
            }}
            className="transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Platforms
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">
            {productLabel}
          </span>
        </nav>

        <div className="grid grid-cols-[1.06fr_0.94fr] items-center gap-10 xl:gap-14">
          <div className="self-start pt-1">
            <div
              className={`${staggerClass} inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100`}
            >
              <span
                className="grid h-5 w-5 place-items-center rounded-full text-white"
                style={{ backgroundColor: eyebrowIconBg }}
                aria-hidden="true"
              >
                {eyebrowIcon}
              </span>
              <span>{eyebrow}</span>
            </div>

            <h1
              className={`${staggerClass} mt-5 font-display text-[clamp(42px,4.4vw,58px)] leading-[1.05] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white`}
            >
              <span className="block">{headlineTop}</span>
              <span
                className="block bg-clip-text text-transparent"
                style={{ backgroundImage: accentGradient }}
              >
                {headlineAccent}
              </span>
            </h1>

            <p
              className={`${staggerClass} mt-4 max-w-[590px] text-[18px] leading-[1.68] text-[#334155] dark:text-slate-200`}
            >
              {subtitle}
            </p>

            <div className={`${staggerClass} mt-6 flex flex-wrap items-center gap-3`}>
              <motion.a
                href={primaryAction.href ?? "#"}
                onClick={(e) =>
                  handleActionClick(e, primaryAction, reducedMotion, onNavigate)
                }
                whileHover={reducedMotion ? undefined : { scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                style={{ backgroundImage: ctaGradient }}
                className="liquid-glass-cta group inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-[14.5px] font-semibold text-white"
              >
                <span>{primaryAction.label}</span>
                <HoverArrow size={17} />
              </motion.a>
              <a
                href={secondaryAction.href ?? "#"}
                onClick={(e) =>
                  handleActionClick(e, secondaryAction, reducedMotion, onNavigate)
                }
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400/50"
              >
                <span>{secondaryAction.label}</span>
                <HoverArrow size={15} />
              </a>
            </div>

            <div
              className={`${staggerClass} mt-8 grid max-w-[610px] grid-cols-3 gap-4 border-t border-[#CBD5E1]/75 pt-5 dark:border-slate-700/75`}
            >
              {standards.map((item) => (
                <div key={item.title} className="flex items-start gap-2">
                  <VerifiedOutlinedIcon
                    sx={{ fontSize: 16, color: "#0F766E" }}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[13px] leading-snug font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={staggerClass}>{visual}</div>
        </div>
      </div>
    </section>
  );
}

export function PlatformHeroTablet({
  sectionId,
  productLabel,
  backdrop = "medisys-pulse",
  eyebrow,
  eyebrowIcon,
  eyebrowIconBg = "#1D4ED8",
  headlineTop,
  headlineAccent,
  accentGradient = "linear-gradient(90deg,#1D4ED8,#0D9488)",
  ctaGradient = "linear-gradient(90deg,#1D4ED8 0%,#0F766E 100%)",
  glowTopClass = "bg-[#38BDF8]/16",
  subtitle,
  primaryAction,
  secondaryAction,
  standards,
  visual,
  onNavigate,
}: PlatformHeroTemplateProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id={sectionId}
      className="hero-surface relative overflow-hidden pt-28 pb-14"
    >
      <HeroBackdropDecoration backdrop={backdrop} />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-8 h-72 w-72 rounded-full blur-3xl ${glowTopClass}`}
      />

      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">
            {productLabel}
          </span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <span
            className="grid h-5 w-5 place-items-center rounded-full text-white"
            style={{ backgroundColor: eyebrowIconBg }}
            aria-hidden="true"
          >
            {eyebrowIcon}
          </span>
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-4 font-display text-[40px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{headlineTop}</span>
          <span
            className="block bg-clip-text text-transparent"
            style={{ backgroundImage: accentGradient }}
          >
            {headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 max-w-[740px] text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
          {subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <motion.a
            href={primaryAction.href ?? "#"}
            onClick={(e) =>
              handleActionClick(e, primaryAction, reducedMotion, onNavigate)
            }
            whileHover={reducedMotion ? undefined : { scale: 1.025, y: -1 }}
            whileTap={{ scale: 0.98 }}
            style={{ backgroundImage: ctaGradient }}
            className="liquid-glass-cta group inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-white"
          >
            <span>{primaryAction.label}</span>
            <HoverArrow size={16} />
          </motion.a>
          <a
            href={secondaryAction.href ?? "#"}
            onClick={(e) =>
              handleActionClick(e, secondaryAction, reducedMotion, onNavigate)
            }
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          >
            <span>{secondaryAction.label}</span>
            <HoverArrow size={15} />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#CBD5E1]/75 pt-4 dark:border-slate-700/75">
          {standards.map((item) => (
            <div key={item.title} className="flex items-start gap-2">
              <VerifiedOutlinedIcon
                sx={{ fontSize: 15, color: "#0F766E" }}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#475569] dark:text-slate-300">
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">{visual}</div>
      </div>
    </section>
  );
}

export function PlatformHeroMobile({
  sectionId,
  productLabel,
  backdrop = "medisys-pulse",
  eyebrow,
  eyebrowIcon,
  eyebrowIconBg = "#1D4ED8",
  headlineTop,
  headlineAccent,
  accentGradient = "linear-gradient(90deg,#1D4ED8,#0D9488)",
  ctaGradient = "linear-gradient(90deg,#1D4ED8 0%,#0F766E 100%)",
  glowTopClass = "bg-[#38BDF8]/16",
  subtitle,
  primaryAction,
  secondaryAction,
  standards,
  visual,
  onNavigate,
}: PlatformHeroTemplateProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id={sectionId}
      className="hero-surface relative overflow-hidden pt-24 pb-10"
    >
      <HeroBackdropDecoration backdrop={backdrop} />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 right-[-5rem] h-64 w-64 rounded-full blur-3xl ${glowTopClass}`}
      />

      <div className="relative z-10 mx-auto w-full px-5">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[12.5px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">
            {productLabel}
          </span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <span
            className="grid h-4 w-4 place-items-center rounded-full text-white"
            style={{ backgroundColor: eyebrowIconBg }}
            aria-hidden="true"
          >
            {eyebrowIcon}
          </span>
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-3.5 font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          <span className="block">{headlineTop}</span>
          <span
            className="block bg-clip-text text-transparent"
            style={{ backgroundImage: accentGradient }}
          >
            {headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {subtitle}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <motion.a
            href={primaryAction.href ?? "#"}
            onClick={(e) =>
              handleActionClick(e, primaryAction, reducedMotion, onNavigate)
            }
            whileTap={{ scale: 0.98 }}
            style={{ backgroundImage: ctaGradient }}
            className="liquid-glass-cta group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white"
          >
            <span>{primaryAction.label}</span>
            <HoverArrow size={16} />
          </motion.a>
          <a
            href={secondaryAction.href ?? "#"}
            onClick={(e) =>
              handleActionClick(e, secondaryAction, reducedMotion, onNavigate)
            }
            className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          >
            <span>{secondaryAction.label}</span>
            <HoverArrow size={14} />
          </a>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-[#CBD5E1]/75 pt-4 dark:border-slate-700/75">
          {standards.map((item) => (
            <div key={item.title} className="flex items-center gap-2">
              <VerifiedOutlinedIcon
                sx={{ fontSize: 15, color: "#0F766E" }}
                className="shrink-0"
                aria-hidden="true"
              />
              <span className="text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                {item.title}
              </span>
              <span className="text-[12px] text-[#475569] dark:text-slate-300">
                · {item.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6">{visual}</div>
      </div>
    </section>
  );
}
