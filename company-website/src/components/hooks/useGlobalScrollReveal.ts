import { useEffect } from "react";
import type { PageView } from "../store/useAppStore";
import { useReducedMotion } from "./useReducedMotion";

function isHeroSection(section: HTMLElement): boolean {
  if (section.classList.contains("hero-surface")) return true;
  const id = section.id.toLowerCase();
  if (id === "home" || id.endsWith("-hero")) return true;
  return false;
}

function isDecorativeOrFixed(el: HTMLElement): boolean {
  if (el.getAttribute("aria-hidden") === "true") return true;
  if (el.dataset.srSkip === "true") return true;
  const style = window.getComputedStyle(el);
  if (style.position === "fixed" || style.position === "absolute") return true;
  if (style.display === "none") return true;
  return false;
}

function hasStickyDescendant(el: HTMLElement): boolean {
  const style = window.getComputedStyle(el);
  if (style.position === "sticky") return true;
  const stickyCandidates = el.querySelectorAll<HTMLElement>(
    '[class*="sticky"], [style*="sticky"]'
  );
  return stickyCandidates.length > 0;
}

function collectSectionTargets(section: HTMLElement): HTMLElement[] {
  if (isHeroSection(section) || section.dataset.srSkip === "true") return [];

  const directChildren = Array.from(section.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && !isDecorativeOrFixed(child)
  );

  if (directChildren.length === 0) return [];

  const targets: HTMLElement[] = [];

  for (const wrapper of directChildren) {
    if (wrapper.dataset.srSkip === "true") continue;

    const innerBlocks = Array.from(wrapper.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement &&
        !isDecorativeOrFixed(child) &&
        child.dataset.srSkip !== "true"
    );

    if (innerBlocks.length >= 2 && innerBlocks.length <= 10) {
      for (const block of innerBlocks) {
        if (!block.closest('[data-sr-skip="true"]')) {
          targets.push(block);
        }
      }
    } else if (!wrapper.querySelector('[data-sr-skip="true"]')) {
      targets.push(wrapper);
    }
  }

  return targets;
}

/**
 * Globally reveals section content across all pages as the user scrolls,
 * always resetting when scrolled out of view so animations replay infinitely.
 * Preserves Hero entrance animations, sticky sidebars, and reduced-motion preferences.
 */
export function useGlobalScrollReveal(page: PageView) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const main = document.getElementById("main-content");
    if (!main) return;

    const observed = new WeakSet<HTMLElement>();
    const tracked = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.dataset.srState = "visible";
          } else {
            // Reset offscreen so the entrance animation replays cleanly on re-entry
            el.dataset.srState = "hidden";
          }
        }
      },
      {
        rootMargin: "0px 0px -4% 0px",
        threshold: 0.02,
      }
    );

    const registerElements = () => {
      const sections = Array.from(main.querySelectorAll<HTMLElement>("section"));
      const footer = document.querySelector<HTMLElement>("footer");
      const allGroups: HTMLElement[][] = sections.map(collectSectionTargets);
      if (footer && footer.dataset.srSkip !== "true") {
        const footerInner = Array.from(footer.children).filter(
          (child): child is HTMLElement =>
            child instanceof HTMLElement && !isDecorativeOrFixed(child)
        );
        if (footerInner.length > 0) {
          allGroups.push(footerInner);
        }
      }

      const vh = window.innerHeight;

      for (const group of allGroups) {
        group.forEach((el, idx) => {
          if (observed.has(el)) return;
          observed.add(el);
          tracked.add(el);

          if (hasStickyDescendant(el)) {
            el.dataset.srFadeOnly = "true";
          }

          const delayMs = Math.min(idx * 75, 225);
          el.style.setProperty("--sr-delay", `${delayMs}ms`);

          const rect = el.getBoundingClientRect();
          const inView = rect.height > 0 && rect.bottom > 0 && rect.top < vh * 0.96;
          el.dataset.srState = inView ? "visible" : "hidden";

          // Always keep observing so elements reset & replay infinitely
          observer.observe(el);
        });
      }
    };

    // Sync check on scroll/resize for Lenis programmatic or hash scrolls
    let rafId = 0;
    const onScrollSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const vh = window.innerHeight;
        for (const el of tracked) {
          if (!el.isConnected) {
            tracked.delete(el);
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.height === 0) continue;
          const isVisibleNow = rect.bottom > 0 && rect.top < vh * 0.96;
          if (isVisibleNow && el.dataset.srState !== "visible") {
            el.dataset.srState = "visible";
          } else if (!isVisibleNow && el.dataset.srState !== "hidden") {
            el.dataset.srState = "hidden";
          }
        }
      });
    };

    const initTimer = window.setTimeout(() => {
      registerElements();
    }, 60);

    const secondTimer = window.setTimeout(() => {
      registerElements();
      onScrollSync();
    }, 300);

    const mutationObserver = new MutationObserver(() => {
      registerElements();
    });
    mutationObserver.observe(main, { childList: true, subtree: true });

    window.addEventListener("scroll", onScrollSync, { passive: true });
    window.addEventListener("resize", onScrollSync, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(secondTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", onScrollSync);
      window.removeEventListener("resize", onScrollSync);
    };
  }, [page, reducedMotion]);
}
