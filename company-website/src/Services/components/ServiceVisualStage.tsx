import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { assetUrl } from "../../components/data/siteData";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { ServiceDetailItem } from "../serviceCatalog";
import ServiceFloatingOrbs from "./ServiceFloatingOrbs";

interface ServiceVisualStageProps {
  service: ServiceDetailItem;
  darkSurface: boolean;
}

export default function ServiceVisualStage({
  service,
  darkSurface,
}: ServiceVisualStageProps) {
  const reducedMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);

  const smoothX = useSpring(mx, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const robotShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const robotShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const cursorSheen = useMotionTemplate`radial-gradient(280px circle at ${spotX}% ${spotY}%, ${service.color}28, transparent 72%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return;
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
    spotY.set(40);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className="relative flex flex-col gap-5 select-none"
    >
      {/* Main 3D Perspective Luxury Showcase Stage */}
      <motion.div
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative overflow-visible rounded-[8px] border p-4 sm:p-5 ${
          darkSurface
            ? "border-white/15 bg-[linear-gradient(150deg,rgba(19,34,64,0.88)_0%,rgba(9,18,38,0.92)_100%)] shadow-[0_28px_64px_-18px_rgba(2,6,23,0.85)]"
            : "border-[#DCE6F5] bg-[linear-gradient(150deg,rgba(255,255,255,0.96)_0%,rgba(244,248,255,0.94)_100%)] shadow-[0_24px_56px_-18px_rgba(15,23,42,0.14)] dark:border-slate-700/80 dark:bg-slate-900/90"
        }`}
      >
        {/* Top Accent Hairline Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-[8px]"
          style={{ backgroundColor: service.color }}
        />

        {/* Cursor-Following Subtle Sheen */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: cursorSheen }}
            className="pointer-events-none absolute inset-0 rounded-[8px]"
          />
        )}

        {/* Window Chrome Header */}
        <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: service.color }}
            />
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                darkSurface ? "text-slate-300" : "text-[#475569] dark:text-slate-300"
              }`}
            >
              {service.stageBadge}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${
              darkSurface
                ? "border-white/15 bg-white/8 text-teal-300"
                : "border-[#DCE6F5] bg-white text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Production Ready</span>
          </span>
        </div>

        {/* Framed Product / Architecture Showcase Visual */}
        <div
          className={`relative z-10 overflow-hidden rounded-[8px] border ${
            darkSurface
              ? "border-white/12 bg-[#071124]"
              : "border-[#E1E9F5] bg-[#0B1528] dark:border-slate-700"
          }`}
        >
          <img
            src={assetUrl(service.heroImage)}
            alt={service.heroImageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(6,16,34,0.68)_100%)]"
          />

          {/* Floating Bottom-Left Glass Telemetry Badge */}
          <motion.div
            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            className="absolute bottom-3 left-3 z-20 rounded-[8px] border border-white/20 bg-slate-950/75 px-3.5 py-2 backdrop-blur-md"
          >
            <div
              className="font-display text-[18px] font-extrabold leading-none"
              style={{ color: service.accentLight }}
            >
              {service.stageMetricValue}
            </div>
            <div className="mt-0.5 text-[10.5px] font-semibold tracking-wide text-slate-200">
              {service.stageMetricLabel}
            </div>
          </motion.div>
        </div>

        {/* Floating Specialist Robot Companion */}
        <motion.div
          style={
            reducedMotion
              ? undefined
              : {
                  x: robotShiftX,
                  y: robotShiftY,
                }
          }
          className="pointer-events-none absolute -right-3 -bottom-6 z-20 w-[108px] sm:-right-5 sm:-bottom-8 sm:w-[138px]"
        >
          <motion.img
            src={assetUrl(service.robotImage)}
            alt={`${service.title} specialist mascot`}
            width={160}
            height={160}
            loading="lazy"
            draggable={false}
            animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-auto w-full object-contain drop-shadow-[0_18px_24px_rgba(15,23,42,0.32)]"
          />
        </motion.div>
      </motion.div>

      {/* Playable Floating Real-Logo Tech Orbs + Floor Ball Shades */}
      <div
        className={`relative rounded-[8px] border px-4 pt-4 pb-3 ${
          darkSurface
            ? "border-white/10 bg-white/[0.04]"
            : "border-[#E1E9F5] bg-[#F7FAFE]/90 dark:border-slate-800 dark:bg-slate-900/70"
        }`}
      >
        <div
          className={`mb-2 text-center text-[10.5px] font-bold uppercase tracking-[0.14em] ${
            darkSurface ? "text-slate-400" : "text-[#64748B] dark:text-slate-400"
          }`}
        >
          Interactive Stack · Hover, Drag, or Click Orbs
        </div>
        <ServiceFloatingOrbs
          techStack={service.techStack}
          accentColor={service.color}
          darkSurface={darkSurface}
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
