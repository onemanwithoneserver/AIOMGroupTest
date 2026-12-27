import { flushSync } from "react-dom";
import type { ThemeMode } from "../store/useAppStore";

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => ViewTransitionLike;
};

let activeFallbackOverlay: HTMLDivElement | null = null;

function clearFallbackOverlay() {
  if (activeFallbackOverlay && activeFallbackOverlay.parentNode) {
    activeFallbackOverlay.parentNode.removeChild(activeFallbackOverlay);
  }
  activeFallbackOverlay = null;
}

/**
 * Transitions between light and dark themes with a smooth radial "blacked"
 * eclipse sweep when entering dark mode, and a smooth radial reveal when
 * returning to light mode.
 */
export function transitionTheme(
  nextTheme: ThemeMode,
  applyTheme: (theme: ThemeMode) => void,
  originEl?: HTMLElement | null,
  pointerCoords?: { clientX: number; clientY: number }
): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    applyTheme(nextTheme);
    return;
  }

  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  if (prefersReducedMotion) {
    applyTheme(nextTheme);
    return;
  }

  let x = window.innerWidth - 48;
  let y = 32;

  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
  } else if (
    pointerCoords &&
    (pointerCoords.clientX !== 0 || pointerCoords.clientY !== 0)
  ) {
    x = pointerCoords.clientX;
    y = pointerCoords.clientY;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const root = document.documentElement;
  const docWithVT = document as DocumentWithViewTransition;

  if (typeof docWithVT.startViewTransition === "function") {
    const modeTag = nextTheme === "dark" ? "to-dark" : "to-light";
    root.setAttribute("data-theme-transition", modeTag);

    const transition = docWithVT.startViewTransition(() => {
      flushSync(() => {
        applyTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        const clipFrom = `circle(0px at ${x}px ${y}px)`;
        const clipTo = `circle(${endRadius}px at ${x}px ${y}px)`;

        if (nextTheme === "dark") {
          // Smooth blackout eclipse: dim the exiting light canvas and expand
          // a deep obsidian-black wave smoothly across the viewport before
          // revealing crisp dark-mode contrast.
          root.animate(
            [
              { filter: "brightness(1)", offset: 0 },
              { filter: "brightness(0.38)", offset: 0.65 },
              { filter: "brightness(0.22)", offset: 1 },
            ],
            {
              duration: 820,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-old(root)",
              fill: "forwards",
            }
          );

          root.animate(
            [
              {
                clipPath: clipFrom,
                filter: "brightness(0.22)",
                offset: 0,
              },
              {
                clipPath: clipTo,
                filter: "brightness(0.52)",
                offset: 0.68,
              },
              {
                clipPath: clipTo,
                filter: "brightness(1)",
                offset: 1,
              },
            ],
            {
              duration: 840,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
              fill: "forwards",
            }
          );
        } else {
          root.animate(
            [
              { clipPath: clipFrom },
              { clipPath: clipTo },
            ],
            {
              duration: 620,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
              fill: "forwards",
            }
          );
        }
      })
      .catch(() => {
        // Ignore aborted transitions when toggled rapidly
      });

    transition.finished
      .finally(() => {
        if (root.getAttribute("data-theme-transition") === modeTag) {
          root.removeAttribute("data-theme-transition");
        }
      })
      .catch(() => {
        root.removeAttribute("data-theme-transition");
      });

    return;
  }

  // Fallback smooth blackout veil when View Transitions API is unavailable
  clearFallbackOverlay();
  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:99999",
    "pointer-events:none",
    `background:${nextTheme === "dark" ? "#020617" : "#f8fafc"}`,
    `clip-path:circle(0px at ${x}px ${y}px)`,
    "opacity:1",
  ].join(";");
  document.body.appendChild(overlay);
  activeFallbackOverlay = overlay;

  const expand = overlay.animate(
    [
      { clipPath: `circle(0px at ${x}px ${y}px)` },
      { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` },
    ],
    {
      duration: 340,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }
  );

  expand.onfinish = () => {
    flushSync(() => {
      applyTheme(nextTheme);
    });
    const fadeOut = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 420,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    });
    fadeOut.onfinish = clearFallbackOverlay;
  };
}
