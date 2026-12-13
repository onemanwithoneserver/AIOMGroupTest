import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  showcaseServices,
  useShowcaseNav,
  type ServiceShowcaseProps,
} from "../data";
import { ServiceSectionBand } from "./ServiceSectionBand";

interface ServiceShowcaseDesktopProps extends ServiceShowcaseProps {
  isTablet?: boolean;
}

export default function ServiceShowcaseDesktop({
  onNavigate,
  isTablet = false,
}: ServiceShowcaseDesktopProps) {
  const reducedMotion = useReducedMotion();
  const {
    activeServiceId,
    showStickyBar,
    setSelectedServiceId,
    jumpToService,
  } = useShowcaseNav();

  return (
    <div id="service-showcase" className="relative">
      {/* Single Sticky Quick-Jump Pill (replaces global Navbar cleanly while inside ServiceShowcase) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -64, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
          >
            <nav
              aria-label="Services quick jump"
              className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[54px] w-fit max-w-full items-center overflow-x-auto rounded-full px-3"
            >
              <div className="inline-flex items-center gap-0.5 p-1">
                {showcaseServices.map((svc) => {
                  const isActive = activeServiceId === svc.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => jumpToService(svc.id, reducedMotion)}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative inline-flex min-h-[38px] shrink-0 cursor-pointer items-center rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isActive
                          ? "font-bold text-[#0F172A] dark:text-white"
                          : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="serviceShowcaseActiveBar"
                          transition={{ duration: 0.2 }}
                          className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full"
                          style={{ backgroundColor: svc.accent }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="whitespace-nowrap">{svc.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dedicated Deep-Dive Sections for All 8 Disciplines */}
      {showcaseServices.map((service, idx) => (
        <ServiceSectionBand
          key={service.id}
          service={service}
          index={idx}
          isTablet={isTablet}
          onSelectService={setSelectedServiceId}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}
