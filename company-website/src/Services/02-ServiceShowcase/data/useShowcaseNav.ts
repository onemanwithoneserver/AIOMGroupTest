import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { useAppStore, type ServiceId } from "../../../components/store/useAppStore";
import { showcaseServices } from "./services";

/**
 * Coordinates single sticky sub-nav visibility with the global Navbar
 * (`servicesSubNavActive`), observes which `#service-<id>` section is active,
 * and exposes smooth jump-to-discipline navigation.
 */
export function useShowcaseNav() {
  const lenis = useLenis();
  const selectedServiceId = useAppStore((s) => s.selectedServiceId);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);
  const setServicesSubNavActive = useAppStore((s) => s.setServicesSubNavActive);

  const [scrolledOverride, setScrolledOverride] = useState<{
    forSelected: ServiceId;
    id: ServiceId;
  } | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const activeServiceId =
    scrolledOverride?.forSelected === selectedServiceId
      ? scrolledOverride.id
      : selectedServiceId;

  useEffect(() => {
    let rafId = 0;

    const evaluateBar = () => {
      rafId = 0;
      const heroEl = document.getElementById("services-hero");
      const showcaseEl = document.getElementById("service-showcase");
      if (!heroEl || !showcaseEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const showcaseRect = showcaseEl.getBoundingClientRect();
      const active = heroRect.bottom <= 12 && showcaseRect.bottom > 96;
      setShowStickyBar(active);
      setServicesSubNavActive(active);
    };

    const scheduleEval = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluateBar);
    };

    evaluateBar();
    window.addEventListener("scroll", scheduleEval, { passive: true });
    window.addEventListener("resize", scheduleEval);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEval);
      window.removeEventListener("resize", scheduleEval);
      setServicesSubNavActive(false);
    };
  }, [setServicesSubNavActive]);

  useEffect(() => {
    const els = showcaseServices
      .map((s) => document.getElementById(`service-${s.id}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id.replace(/^service-/, "") as
          | ServiceId
          | undefined;
        if (topId) setScrolledOverride({ forSelected: selectedServiceId, id: topId });
      },
      { rootMargin: "-18% 0px -48% 0px", threshold: [0.12, 0.35, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedServiceId]);

  const jumpToService = useCallback(
    (id: ServiceId, reducedMotion = false) => {
      setSelectedServiceId(id);
      setScrolledOverride({ forSelected: id, id });
      const targetHash = `#service-${id}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, "", `${window.location.pathname}${targetHash}`);
      }
      const el = document.getElementById(`service-${id}`);
      if (!el) return;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(el, {
          offset: -72,
          immediate: reducedMotion,
          force: true,
        });
      } else {
        el.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [lenis, setSelectedServiceId]
  );

  return {
    activeServiceId,
    selectedServiceId,
    showStickyBar,
    setSelectedServiceId,
    jumpToService,
  };
}
