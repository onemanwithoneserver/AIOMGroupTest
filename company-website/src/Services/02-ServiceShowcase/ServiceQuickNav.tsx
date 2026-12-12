import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import type { ServiceId } from "../../components/store/useAppStore";
import { showcaseServices } from "./data";

interface ServiceQuickNavProps {
  activeId: ServiceId;
  onSelect: (id: ServiceId) => void;
}

export default function ServiceQuickNav({
  activeId,
  onSelect,
}: ServiceQuickNavProps) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !active) return;

    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.left < navRect.left) {
      nav.scrollLeft += activeRect.left - navRect.left;
    } else if (activeRect.right > navRect.right) {
      nav.scrollLeft += activeRect.right - navRect.right;
    }
  }, [activeId]);

  return (
    <div className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[52px] w-fit max-w-full items-center overflow-hidden rounded-full px-3.5">
      <nav
        ref={navRef}
        aria-label="Services quick jump"
        className="service-quick-nav relative z-10 max-w-full overflow-x-auto"
      >
        <div className="inline-flex w-max items-center gap-0.5 p-1">
          {showcaseServices.map((service) => {
            const isActive = activeId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelect(service.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  isActive
                    ? "font-bold text-[#0F172A] dark:text-white"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="section02ServicePillCompact"
                    transition={{ duration: 0.2 }}
                    className="absolute inset-x-3 bottom-0 z-10 h-0.5 rounded-full"
                    style={{ backgroundColor: service.accent }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {service.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
