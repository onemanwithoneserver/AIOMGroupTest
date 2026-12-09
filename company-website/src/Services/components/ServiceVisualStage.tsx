import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { Icon3D } from "../../components/ui/Icon3D";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { ServiceDetailItem } from "../serviceCatalog";

interface ServiceVisualStageProps {
  service: ServiceDetailItem;
}

export default function ServiceVisualStage({
  service,
}: ServiceVisualStageProps) {
  const reducedMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);

  const smoothX = useSpring(mx, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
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
      className="relative flex flex-col gap-3 select-none"
    >
      <motion.div
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="liquid-glass-card relative overflow-hidden rounded-[12px] p-4 shadow-[0_24px_56px_-18px_rgba(15,23,42,0.16)] sm:p-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
          style={{ backgroundColor: service.color }}
        />
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: cursorSheen }}
            className="pointer-events-none absolute inset-0"
          />
        )}

        <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569] dark:text-slate-300">
            {service.stageBadge}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Production ready
          </span>
        </div>

        <div className="relative grid min-h-[228px] place-items-center overflow-hidden rounded-[10px] border border-slate-700/60 bg-[#08172B] px-5 py-6 text-white sm:min-h-[250px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(ellipse at center, black 0%, transparent 76%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at center, ${service.color}38, transparent 62%)`,
            }}
          />

          <motion.div
            aria-hidden="true"
            animate={reducedMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[178px] w-[178px] rounded-full border border-dashed border-white/20 sm:h-[194px] sm:w-[194px]"
          >
            <span
              className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: service.accentLight }}
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute h-[132px] w-[132px] rounded-full border border-white/15 sm:h-[146px] sm:w-[146px]"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div
              className="grid h-[88px] w-[88px] place-items-center rounded-[24px] border border-white/20 bg-white/10 shadow-[0_0_44px_-8px_var(--service-glow)] backdrop-blur-md"
              style={
                {
                  "--service-glow": `${service.color}AA`,
                } as React.CSSProperties
              }
            >
              <Icon3D
                name={service.icon}
                size={62}
                bgGradient={service.color}
                flat
              />
            </div>
            <p className="mt-3 max-w-[270px] text-[12px] font-medium leading-[1.5] text-slate-200">
              {service.tagline}
            </p>
          </div>

        </div>

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 7 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 mt-3 flex items-center gap-3 rounded-[10px] border border-[#CBD5E1]/70 bg-white/75 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-900/70"
        >
          <span
            className="font-display text-[17px] font-extrabold leading-none"
            style={{ color: service.color }}
          >
            {service.stageMetricValue}
          </span>
          <span className="text-[11px] font-semibold text-[#475569] dark:text-slate-300">
            {service.stageMetricLabel}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
