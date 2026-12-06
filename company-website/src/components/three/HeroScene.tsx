import { lazy, Suspense, useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { assetUrl, robotSquad } from "../data/siteData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useAppStore } from "../store/useAppStore";
import { playRobotWaveSound } from "../lib/sound";

const HeroHoloCanvas = lazy(() => import("./HeroHoloCanvas"));

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * AIOM Hero Robot Stage:
 *  - Compact wrapped layout with zero unnecessary gaps
 *  - Top-right wrapped message card with animated progress hairline
 *  - Pure luminous 3D WebGL hologram orbital rings, crystal prisms & rising motes (NO black shapes)
 *  - Round two-tier white glass hologram pedestal with glowing {COLOR} ring & 4 slim docked cables
 *  - 5 identical-body 1200x1200 transparent robots resting cleanly on the top pedestal ring
 *  - Centered tab pills below base: glossy spheres for unselected, clean label-only pill (NO dot) for selected
 */
export default function HeroScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgUid = useId().replace(/:/g, "");
  const reducedMotion = useReducedMotion();

  const theme = useAppStore((s) => s.theme);
  const activeRobotIndex = useAppStore((s) => s.activeRobotIndex);
  const setActiveRobotIndex = useAppStore((s) => s.setActiveRobotIndex);
  const triggerRobotWave = useAppStore((s) => s.triggerRobotWave);
  const soundEnabled = useAppStore((s) => s.soundEnabled);

  const [isVisible, setIsVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [pulse, setPulse] = useState(false);
  const [webglReady, setWebglReady] = useState(false);

  // Interactive 3D perspective tilt + cursor spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(45);
  const smoothX = useSpring(mx, { stiffness: 190, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 190, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // Load the 3D hologram chunk after idle on desktop only, and preload remaining robot WebPs after first paint
  useEffect(() => {
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches;
    const canWebGL = isDesktop && detectWebGL();

    const loadDeferredAssets = () => {
      if (canWebGL) setWebglReady(true);
      robotSquad.slice(1).forEach((r) => {
        const img = new Image();
        img.src = assetUrl(r.image);
      });
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(loadDeferredAssets, {
        timeout: 900,
      });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(loadDeferredAssets, 350);
    return () => window.clearTimeout(timer);
  }, []);

  // Pause timers/3D when off-screen or hidden
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisChange = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  // Auto-advance one-by-one through all 5 robots every 5 seconds
  useEffect(() => {
    if (!isVisible || !tabVisible) return;
    const timer = window.setInterval(() => {
      const current = useAppStore.getState().activeRobotIndex;
      setActiveRobotIndex((current + 1) % robotSquad.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isVisible, tabVisible, activeRobotIndex, setActiveRobotIndex]);

  const safeIdx = activeRobotIndex % robotSquad.length;
  const currentRobot = robotSquad[safeIdx] ?? robotSquad[0];
  const labelColor = theme === "dark" ? currentRobot.accent : currentRobot.ink;

  const cursorGlow = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, ${currentRobot.accent}24, transparent 70%)`;

  function selectRobot(nextIdx: number) {
    setActiveRobotIndex(nextIdx);
    triggerRobotWave();
    setPulse(true);
    playRobotWaveSound(soundEnabled);
    window.setTimeout(() => setPulse(false), 380);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
  }

  function handlePointerLeave() {
    mx.set(0);
    my.set(0);
    spotX.set(50);
    spotY.set(45);
  }

  const sideSilverId = `sideSilver-${svgUid}`;
  const sideGlassId = `sideGlass-${svgUid}`;
  const topDiscId = `topDisc-${svgUid}`;
  const discGlowId = `discGlow-${svgUid}`;
  const fadeLId = `fadeL-${svgUid}`;
  const fadeRId = `fadeR-${svgUid}`;
  const pulseLId = `pulseL-${svgUid}`;
  const pulseRId = `pulseR-${svgUid}`;
  const blur6Id = `blur6-${svgUid}`;
  const blur14Id = `blur14-${svgUid}`;

  return (
    <div
      ref={stageRef}
      style={{ ["--stage-accent" as string]: currentRobot.accent }}
      className="relative mx-auto flex w-[320px] flex-col sm:w-[460px] lg:w-[540px]"
    >
      <div className="relative z-20 mx-auto mb-5 w-full max-w-[460px]">
        <div className="liquid-glass-card relative flex min-h-[72px] items-center overflow-hidden rounded-[4px] px-4 pt-3 pb-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentRobot.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative z-10 flex w-full items-start justify-between gap-3"
              aria-live="polite"
            >
              <div className="min-w-0 flex-1 text-left">
                <div className="font-display text-[14px] leading-tight font-bold text-[var(--text)] sm:text-[15px]">
                  {currentRobot.name}
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-[var(--text-muted)] sm:text-[13px]">
                  {currentRobot.tagline}
                </p>
              </div>
              <span
                className="liquid-glass-chip shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase sm:text-[10.5px]"
                style={{ color: labelColor }}
              >
                {currentRobot.tag}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Larger Rounded Speech-Bubble Triangle + Progress Line Traveling Through the Triangle Tip */}
        <svg
          viewBox="0 0 460 22"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[15px] left-0 z-20 h-[22px] w-full overflow-visible"
        >
          <path
            d="M 210 2 L 226 17 Q 230 21 234 17 L 250 2 Z"
            className="fill-[#F6FAFF]/95 stroke-white/85 dark:fill-[#121D3A]/95 dark:stroke-white/20"
            strokeWidth="1.2"
          />
          <motion.path
            key={`progress-${currentRobot.id}`}
            d="M 4 2 L 210 2 L 226 17 Q 230 21 234 17 L 250 2 L 456 2"
            fill="none"
            stroke={currentRobot.accent}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: safeIdx * 0.2 }}
            animate={{ pathLength: (safeIdx + 1) * 0.2 }}
            transition={{ duration: 5, ease: "linear" }}
            style={{
              filter: `drop-shadow(0 0 8px ${currentRobot.accent})`,
            }}
          />
        </svg>
      </div>

      {/* Interactive 3D Robot + White Glass Hologram Pedestal Stage (Clear Headroom for All 5 Poses) */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 1100 }}
        className="relative aspect-[540/505] w-full select-none"
      >
        {/* Soft Radial Ambient Glow + Cursor-Following Hologram Spotlight */}
        <div
          className="pointer-events-none absolute inset-x-[6%] top-[4%] bottom-[8%] rounded-full transition-all duration-500"
          style={{
            background: `radial-gradient(closest-side, ${currentRobot.glow}, transparent)`,
          }}
          aria-hidden="true"
        />
        {!reducedMotion && (
          <motion.div
            style={{ background: cursorGlow }}
            className="pointer-events-none absolute inset-0 z-0 rounded-full"
            aria-hidden="true"
          />
        )}

        {/* Luminous 3D Three.js / R3F Hologram Rings, Crystal Prisms & Rising Motes (NO black fill) */}
        {webglReady && (
          <Suspense fallback={null}>
            <HeroHoloCanvas
              accentColor={currentRobot.accent}
              active={isVisible && tabVisible}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        )}

        {/* Holographic Pulse Shockwave on Agent Switch */}
        <AnimatePresence>
          {!reducedMotion && (
            <motion.div
              key={`wave-${currentRobot.id}`}
              initial={{ opacity: 0.7, scale: 0.45 }}
              animate={{ opacity: 0, scale: 1.25 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ borderColor: currentRobot.accent }}
              className="pointer-events-none absolute bottom-[27%] left-1/2 z-[1] h-[18%] w-[58%] -translate-x-1/2 rounded-[50%] border-2"
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        {/* Round Two-Tier White Glass Hologram Pedestal + 4 Slim Docked Cables */}
        <svg
          viewBox="0 0 640 250"
          role="img"
          aria-label="White glass hologram pedestal with four docked cables"
          className="pointer-events-none absolute inset-x-0 bottom-[10.5%] z-[2] h-auto w-full overflow-visible"
        >
          <defs>
            <linearGradient id={sideSilverId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F4F7FC" />
              <stop offset="1" stopColor="#B4C0D6" />
            </linearGradient>
            <linearGradient id={sideGlassId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#CFD9EB" />
            </linearGradient>
            <radialGradient id={topDiscId} cx="50%" cy="45%" r="60%">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#E4EBF7" />
            </radialGradient>
            <radialGradient id={discGlowId} cx="50%" cy="50%" r="50%">
              <stop
                offset="0"
                stopColor={currentRobot.accent}
                stopOpacity="0.38"
              />
              <stop
                offset="1"
                stopColor={currentRobot.accent}
                stopOpacity="0"
              />
            </radialGradient>
            <linearGradient
              id={fadeLId}
              gradientUnits="userSpaceOnUse"
              x1="10"
              y1="0"
              x2="120"
              y2="0"
            >
              <stop offset="0" stopColor="#9FADC6" stopOpacity="0" />
              <stop offset="1" stopColor="#9FADC6" stopOpacity="1" />
            </linearGradient>
            <linearGradient
              id={fadeRId}
              gradientUnits="userSpaceOnUse"
              x1="630"
              y1="0"
              x2="520"
              y2="0"
            >
              <stop offset="0" stopColor="#9FADC6" stopOpacity="0" />
              <stop offset="1" stopColor="#9FADC6" stopOpacity="1" />
            </linearGradient>
            <linearGradient
              id={pulseLId}
              gradientUnits="userSpaceOnUse"
              x1="10"
              y1="0"
              x2="120"
              y2="0"
            >
              <stop
                offset="0"
                stopColor={currentRobot.accent}
                stopOpacity="0"
              />
              <stop
                offset="1"
                stopColor={currentRobot.accent}
                stopOpacity="1"
              />
            </linearGradient>
            <linearGradient
              id={pulseRId}
              gradientUnits="userSpaceOnUse"
              x1="630"
              y1="0"
              x2="520"
              y2="0"
            >
              <stop
                offset="0"
                stopColor={currentRobot.accent}
                stopOpacity="0"
              />
              <stop
                offset="1"
                stopColor={currentRobot.accent}
                stopOpacity="1"
              />
            </linearGradient>
            <filter
              id={blur6Id}
              x="-20%"
              y="-80%"
              width="140%"
              height="260%"
            >
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter
              id={blur14Id}
              x="-20%"
              y="-120%"
              width="140%"
              height="340%"
            >
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          {/* Soft Ambient Shadow + Colored Glow (NO black fill) */}
          <ellipse
            cx="320"
            cy="208"
            rx="262"
            ry="26"
            fill="#1E2A5A"
            opacity="0.14"
            filter={`url(#${blur14Id})`}
          />
          <ellipse
            cx="320"
            cy="196"
            rx="220"
            ry="30"
            fill={currentRobot.accent}
            opacity="0.28"
            filter={`url(#${blur14Id})`}
          />

          {/* 4 Slim Cables Plugged into Sides of Base â€” Fully Inside Frame */}
          <path
            d="M 86 159 C 54 158 44 128 12 118"
            fill="none"
            stroke={`url(#${fadeLId})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 86 159 C 54 158 44 128 12 118"
            fill="none"
            stroke={`url(#${pulseLId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 22"
            className="pedestal-cable-pulse"
          />
          <path
            d="M 86 174 C 50 178 30 170 10 164"
            fill="none"
            stroke={`url(#${fadeLId})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 86 174 C 50 178 30 170 10 164"
            fill="none"
            stroke={`url(#${pulseLId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 22"
            className="pedestal-cable-pulse"
          />
          <path
            d="M 554 159 C 586 158 596 128 628 118"
            fill="none"
            stroke={`url(#${fadeRId})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 554 159 C 586 158 596 128 628 118"
            fill="none"
            stroke={`url(#${pulseRId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 22"
            className="pedestal-cable-pulse"
          />
          <path
            d="M 554 174 C 590 178 610 170 630 164"
            fill="none"
            stroke={`url(#${fadeRId})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 554 174 C 590 178 610 170 630 164"
            fill="none"
            stroke={`url(#${pulseRId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 22"
            className="pedestal-cable-pulse"
          />

          {/* Lower Silver-White Glass Base Tier */}
          <path
            d="M 90 150 L 90 182 A 230 48 0 0 0 550 182 L 550 150 Z"
            fill={`url(#${sideSilverId})`}
          />
          <ellipse
            cx="320"
            cy="150"
            rx="230"
            ry="48"
            fill={`url(#${topDiscId})`}
            stroke="#D3DBEA"
            strokeWidth="1.5"
          />
          <ellipse
            cx="320"
            cy="150"
            rx="206"
            ry="42"
            fill="none"
            stroke={currentRobot.accent}
            strokeWidth="5"
            opacity="0.45"
            filter={`url(#${blur6Id})`}
          />
          <ellipse
            cx="320"
            cy="150"
            rx="206"
            ry="42"
            fill="none"
            stroke={currentRobot.accent}
            strokeWidth="1.8"
            opacity="0.85"
          />

          {/* Upper White Glass Hologram Tier + Thin {COLOR} Glowing Ring */}
          <path
            d="M 150 118 L 150 142 A 170 36 0 0 0 490 142 L 490 118 Z"
            fill={`url(#${sideGlassId})`}
          />
          <ellipse
            cx="320"
            cy="118"
            rx="170"
            ry="36"
            fill={`url(#${topDiscId})`}
            stroke="#D3DBEA"
            strokeWidth="1.5"
          />
          <ellipse
            cx="320"
            cy="118"
            rx="170"
            ry="36"
            fill={`url(#${discGlowId})`}
          />
          <ellipse
            cx="320"
            cy="118"
            rx="166"
            ry="34"
            fill="none"
            stroke={currentRobot.accent}
            strokeWidth="7"
            opacity="0.5"
            filter={`url(#${blur6Id})`}
          />
          <ellipse
            cx="320"
            cy="118"
            rx="166"
            ry="34"
            fill="none"
            stroke={currentRobot.accent}
            strokeWidth="2.6"
          />
          <ellipse
            cx="320"
            cy="118"
            rx="118"
            ry="24"
            fill="none"
            stroke={currentRobot.accent}
            strokeWidth="1.4"
            className="pedestal-ring-ripple"
          />
          <ellipse
            cx="320"
            cy="118"
            rx="70"
            ry="14"
            stroke={currentRobot.accent}
            fill={currentRobot.accent}
            fillOpacity="0.12"
            strokeWidth="1.6"
            className="pedestal-ring-ripple"
          />

          {/* 4 Cable Dock Connectors */}
          <rect x="82" y="154" width="14" height="10" rx="3" fill="#5B6B8A" />
          <rect x="82" y="169" width="14" height="10" rx="3" fill="#5B6B8A" />
          <rect x="544" y="154" width="14" height="10" rx="3" fill="#5B6B8A" />
          <rect x="544" y="169" width="14" height="10" rx="3" fill="#5B6B8A" />
        </svg>

        {/* 1200 x 1200 Transparent Robot PNG â€” Centered, Feet Touching Top Pedestal Ring */}
        <motion.div
          role="button"
          tabIndex={0}
          onClick={() => selectRobot((safeIdx + 1) % robotSquad.length)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              selectRobot((safeIdx + 1) % robotSquad.length);
            }
          }}
          aria-label={`${currentRobot.name} (${currentRobot.domain}) â€” click to view next robot`}
          style={{
            rotateX: reducedMotion ? 0 : rotateX,
            rotateY: reducedMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[26.2%] left-[15%] z-10 flex h-[74.85%] w-[70%] cursor-pointer items-center justify-center focus-visible:rounded-3xl focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={currentRobot.id}
              src={assetUrl(currentRobot.image)}
              alt={`${currentRobot.name} — ${currentRobot.domain}`}
              width={800}
              height={800}
              fetchPriority="high"
              draggable={false}
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 10,
                filter: "blur(5px)",
              }}
              animate={{
                opacity: 1,
                scale: pulse ? [1, 1.05, 1] : 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 0.93,
                y: -8,
                filter: "blur(4px)",
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 24,
                opacity: { duration: 0.28 },
                filter: { duration: 0.28 },
              }}
              className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(30,41,90,0.18)]"
            />
          </AnimatePresence>
        </motion.div>

        {/* Liquid Glass Tab Dock Below Base: NO Dot for Selected Tab, Glossy 3D Spheres for Unselected */}
        <div
          role="tablist"
          aria-label="AIOM Specialist Services"
          className="liquid-glass-pill absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full p-1.5"
        >
          {robotSquad.map((agent, idx) => {
            const isSelected = idx === safeIdx;
            const activeInk = theme === "dark" ? agent.accent : agent.ink;
            return (
              <motion.button
                key={agent.id}
                type="button"
                role="tab"
                layout
                aria-selected={isSelected}
                aria-label={`${agent.domain}, slide ${idx + 1} of ${robotSquad.length}`}
                onClick={() => selectRobot(idx)}
                whileHover={reducedMotion ? undefined : { scale: isSelected ? 1.02 : 1.16 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className={`relative z-10 inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-full text-[13px] font-bold sm:min-h-[40px] sm:min-w-[40px] sm:text-[13.5px] ${
                  isSelected ? "px-4" : "px-1.5"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="heroActiveServicePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    style={{
                      borderColor: agent.accent,
                      background:
                        theme === "dark"
                          ? `linear-gradient(145deg, ${agent.accent}2b, ${agent.accent}12)`
                          : `linear-gradient(145deg, rgba(255,255,255,0.92), ${agent.accent}18)`,
                      boxShadow: `0 4px 16px -2px ${agent.glow}, inset 0 1px 1px rgba(255,255,255,0.85)`,
                    }}
                    className="absolute inset-0 rounded-full border-[1.5px]"
                    aria-hidden="true"
                  />
                )}

                {isSelected ? (
                  <motion.span
                    key={`label-${agent.id}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 whitespace-nowrap"
                    style={{ color: activeInk }}
                  >
                    {agent.domain}
                  </motion.span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-[22px] w-[22px] shrink-0 rounded-full sm:h-[25px] sm:w-[25px]"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${agent.accent} 70%)`,
                      boxShadow: `0 0 0 2.5px rgba(255,255,255,0.92), 0 2px 8px ${agent.glow}`,
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
