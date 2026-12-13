import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "../../components/lib/gsap";
import { useAppStore, type PageView } from "../../components/store/useAppStore";

export interface PlatformSectionNavItem {
  readonly id: string;
  readonly label: string;
  readonly accent: string;
}

interface PlatformFloatingNavProps {
  productName: string;
  heroId: string;
  endSectionId: string;
  sections: readonly PlatformSectionNavItem[];
  layoutId: string;
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function PlatformFloatingNav({
  productName,
  heroId,
  endSectionId,
  sections,
  layoutId,
  onNavigate,
}: PlatformFloatingNavProps) {
  const reducedMotion = useReducedMotion();
  const setServicesSubNavActive = useAppStore((s) => s.setServicesSubNavActive);
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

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

      const activationLine = Math.max(96, window.innerHeight * 0.2);
      let currentId = sections[0]?.id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= activationLine) {
          currentId = section.id;
        }
      }
      if (currentId) setActiveId(currentId);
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
  }, [heroId, endSectionId, sections, setServicesSubNavActive]);

  useEffect(() => {
    const nav = navRef.current;
    const bar = barRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!visible || !nav || !bar || !active) return;

    const scroller = getComputedStyle(nav).overflowX === "auto" ? nav : bar;
    const bounds = scroller.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    const offset = item.left < bounds.left
      ? item.left - bounds.left
      : item.right > bounds.right
        ? item.right - bounds.right
        : 0;
    if (offset !== 0) {
      scroller.scrollBy({ left: offset, behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [activeId, reducedMotion, visible]);

  function jumpTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    if (reducedMotion) {
      el.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }
    ensureGsapRegistered();
    gsap.to(window, {
      duration: 0.55,
      scrollTo: { y: el, offsetY: 72 },
      ease: "power2.out",
    });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { y: -72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { y: -72, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3"
        >
          <div ref={barRef} className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[52px] w-full max-w-fit items-center gap-1 overflow-x-auto rounded-full px-2 sm:h-[54px] sm:overflow-visible sm:px-3">
            <nav
              ref={navRef}
              aria-label={`${productName} sections`}
              className="service-quick-nav relative z-10 flex min-w-0 shrink-0 items-center gap-0.5 sm:shrink sm:overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => jumpTo(heroId)}
                className="relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-full px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap text-[#475569] transition-colors hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] dark:text-slate-400 dark:hover:text-white"
              >
                {productName}
              </button>
              {sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpTo(sec.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-full px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] ${
                      isActive
                        ? "font-bold text-[#0F172A] dark:text-white"
                        : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={layoutId}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full"
                        style={{ backgroundColor: sec.accent }}
                        aria-hidden="true"
                      />
                    )}
                    {sec.label}
                  </button>
                );
              })}
            </nav>

            <a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              className="relative z-10 inline-flex min-h-[40px] shrink-0 items-center rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#7C3AED] px-3.5 text-[12px] font-bold whitespace-nowrap text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Book demo
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
