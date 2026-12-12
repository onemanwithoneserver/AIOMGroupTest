import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type PageView } from "../../components/store/useAppStore";

export interface PlatformSectionNavItem {
  readonly id: string;
  readonly label: string;
  readonly accent: string;
}

interface PlatformFloatingNavProps {
  productName: string;
  productAccent?: string;
  heroId: string;
  endSectionId: string;
  sections: readonly PlatformSectionNavItem[];
  layoutId: string;
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function PlatformFloatingNav({
  productName,
  productAccent = "#1D4ED8",
  heroId,
  endSectionId,
  sections,
  layoutId,
  onNavigate,
}: PlatformFloatingNavProps) {
  const reducedMotion = useReducedMotion();
  const setServicesSubNavActive = useAppStore((s) => s.setServicesSubNavActive);

  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const heroEl = document.getElementById(heroId);
      const endEl = document.getElementById(endSectionId);
      if (!heroEl || !endEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();
      const isActive = heroRect.bottom <= 16 && endRect.bottom > 110;
      setVisible(isActive);
      setServicesSubNavActive(isActive);

      const startY = window.scrollY + heroRect.bottom;
      const endY = window.scrollY + endRect.bottom - window.innerHeight * 0.45;
      const denom = Math.max(1, endY - startY);
      const pct = Math.min(1, Math.max(0, (window.scrollY - startY) / denom));
      setProgress(pct);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      setServicesSubNavActive(false);
    };
  }, [heroId, endSectionId, setServicesSubNavActive]);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (intersecting[0]?.target.id) {
          setActiveId(intersecting[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -48% 0px", threshold: [0.12, 0.35, 0.6] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sections]);

  function jumpTo(id: string) {
    setActiveId(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { y: -72, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { y: -72, opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
        >
          <div className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[56px] w-fit max-w-full items-center gap-2 overflow-hidden rounded-full px-3 shadow-lg">
            {/* Product Identity Chip */}
            <button
              type="button"
              onClick={() => jumpTo(heroId)}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-[#CBD5E1]/60 bg-white/75 px-3 py-1 text-[12px] font-extrabold tracking-[-0.01em] text-[#0F172A] transition-colors hover:border-[#1D4ED8]/45 lg:inline-flex dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: productAccent }}
              />
              <span>{productName}</span>
            </button>

            {/* Section Quick-Jump Pills */}
            <nav
              aria-label={`${productName} sections`}
              className="service-quick-nav relative z-10 flex items-center gap-0.5 overflow-x-auto p-1"
            >
              {sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpTo(sec.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[#0F172A]/80 hover:text-[#1D4ED8] dark:text-slate-200 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={layoutId}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full shadow-sm"
                        style={{ backgroundColor: sec.accent }}
                      />
                    )}
                    {sec.label}
                  </button>
                );
              })}
            </nav>

            {/* Quick Demo CTA */}
            <a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              className="hidden shrink-0 items-center gap-1 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-3.5 py-1.5 text-[12px] font-bold text-white shadow-xs transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              <span>Book Demo</span>
              <ArrowOutwardIcon sx={{ fontSize: 13 }} aria-hidden="true" />
            </a>

            {/* Live Scroll Progress Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 bottom-0 h-[2px] overflow-hidden rounded-full bg-slate-900/5 dark:bg-white/10"
            >
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] transition-[width] duration-150 ease-out"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
