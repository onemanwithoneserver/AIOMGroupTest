import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  TechBrandLogo,
  type TechLogoKey,
} from "../../components/three/TechBrandLogos";

export interface ServiceOrbItem {
  label: string;
  logo: TechLogoKey;
  brandColor: string;
}

interface PlayableTechOrbProps {
  item: ServiceOrbItem;
  index: number;
  accentColor: string;
  darkSurface: boolean;
  reducedMotion: boolean;
}

const TOOLTIP_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 12,
};

function PlayableTechOrb({
  item,
  index,
  accentColor,
  darkSurface,
  reducedMotion,
}: PlayableTechOrbProps) {
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [clickPulse, setClickPulse] = useState(0);

  const rawLift = useMotionValue(0);
  const rawNudgeX = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const rawSpin = useMotionValue(0);

  const springLift = useSpring(rawLift, { stiffness: 330, damping: 9, mass: 0.65 });
  const springNudgeX = useSpring(rawNudgeX, { stiffness: 280, damping: 11, mass: 0.6 });
  const springScale = useSpring(rawScale, { stiffness: 360, damping: 10, mass: 0.6 });
  const springSpin = useSpring(rawSpin, { stiffness: 240, damping: 12, mass: 0.7 });

  const shadeScaleX = useTransform(springLift, [-28, 0], [0.58, 1]);
  const shadeScaleY = useTransform(springLift, [-28, 0], [0.64, 1]);
  const shadeOpacity = useTransform(springLift, [-28, 0], [0.3, 0.85]);

  useEffect(() => {
    if (clickPulse === 0) return;
    const timer = window.setTimeout(() => {
      rawLift.set(hovered ? -16 : 0);
      rawScale.set(hovered ? 1.18 : 1);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [clickPulse, hovered, rawLift, rawScale]);

  function handlePointerEnter() {
    setHovered(true);
    if (!reducedMotion) {
      rawLift.set(-16);
      rawScale.set(1.2);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion || dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ry = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    rawNudgeX.set(rx * 12);
    rawLift.set(-16 - ry * 10);
  }

  function handlePointerLeave() {
    setHovered(false);
    rawLift.set(0);
    rawNudgeX.set(0);
    rawScale.set(1);
  }

  function handleClick() {
    if (dragging) return;
    setClickPulse((c) => c + 1);
    if (!reducedMotion) {
      rawSpin.set(rawSpin.get() + 360);
      rawLift.set(-26);
      rawScale.set(1.28);
    }
  }

  const orbBg = darkSurface
    ? "radial-gradient(circle at 30% 25%, rgba(45,62,98,0.96) 0%, rgba(17,27,52,0.95) 68%, rgba(9,16,34,0.98) 100%)"
    : "radial-gradient(circle at 30% 24%, #ffffff 0%, #f3f7ff 62%, #dce7fa 100%)";

  const orbShadow =
    hovered || dragging
      ? `0 18px 30px -6px ${item.brandColor}50, 0 0 0 2px ${item.brandColor}65, inset 0 2px 4px rgba(255,255,255,${darkSurface ? 0.28 : 0.96}), inset 0 -4px 10px ${item.brandColor}32`
      : `0 10px 20px -6px rgba(15,23,42,${darkSurface ? 0.55 : 0.16}), 0 0 0 1px rgba(${darkSurface ? "255,255,255,0.18" : "203,213,225,0.8"}), inset 0 2px 4px rgba(255,255,255,${darkSurface ? 0.22 : 0.92}), inset 0 -3px 8px ${item.brandColor}24`;

  const idleDuration = 3.1 + (index % 4) * 0.35;
  const idleDelay = index * 0.22;

  return (
    <motion.div
      drag={!reducedMotion}
      dragSnapToOrigin
      dragElastic={0.45}
      dragTransition={{ bounceStiffness: 380, bounceDamping: 11 }}
      onDragStart={() => {
        setDragging(true);
        rawScale.set(1.22);
        rawLift.set(-20);
      }}
      onDragEnd={() => {
        setDragging(false);
        rawScale.set(hovered ? 1.18 : 1);
        rawLift.set(hovered ? -16 : 0);
      }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`relative flex cursor-grab flex-col items-center px-1.5 pt-2 pb-1 active:cursor-grabbing ${
        hovered || dragging ? "z-30" : "z-10"
      }`}
      aria-label={`${item.label} — hover, drag, or click to bounce`}
    >
      <AnimatePresence>
        {(hovered || dragging) && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.88 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={TOOLTIP_SPRING}
            style={{ borderColor: `${accentColor}55` }}
            className={`pointer-events-none absolute -top-6 z-40 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold tracking-tight shadow-sm ${
              darkSurface
                ? "bg-slate-900/95 text-white"
                : "bg-white/95 text-[#0F172A]"
            }`}
          >
            {item.label}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                x: springNudgeX,
                y: springLift,
                scale: springScale,
              }
        }
      >
        <motion.div
          animate={
            reducedMotion || hovered || dragging ? { y: 0 } : { y: [0, -6, 0] }
          }
          transition={
            hovered || dragging
              ? { duration: 0.18 }
              : {
                  duration: idleDuration,
                  delay: idleDelay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          style={{
            ...(reducedMotion ? undefined : { rotate: springSpin }),
            background: orbBg,
            boxShadow: orbShadow,
          }}
          className="relative flex h-11 w-11 items-center justify-center rounded-full transition-shadow duration-200 sm:h-12 sm:w-12"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[10%] left-[18%] h-[28%] w-[52%] rounded-full bg-white/75 blur-[1px] dark:bg-white/20"
          />
          <TechBrandLogo
            id={item.logo}
            className="relative z-10 h-5 w-5 sm:h-[25px] sm:w-[25px]"
          />
        </motion.div>
      </motion.div>

      {/* Elliptical Ball Shade on the Floor */}
      <motion.div
        aria-hidden="true"
        style={
          reducedMotion
            ? undefined
            : {
                scaleX: shadeScaleX,
                scaleY: shadeScaleY,
                opacity: shadeOpacity,
              }
        }
        className="pointer-events-none mt-2 flex justify-center"
      >
        <motion.div
          animate={
            reducedMotion || hovered || dragging
              ? { scaleX: 1, opacity: 0.8 }
              : { scaleX: [1, 0.84, 1], opacity: [0.85, 0.45, 0.85] }
          }
          transition={
            hovered || dragging
              ? { duration: 0.18 }
              : {
                  duration: idleDuration,
                  delay: idleDelay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="h-[9px] w-9 rounded-full blur-[3.5px] sm:h-[10px] sm:w-10"
          style={{
            background: darkSurface
              ? `radial-gradient(ellipse at center, rgba(2,6,23,0.9) 0%, ${item.brandColor}42 58%, transparent 100%)`
              : `radial-gradient(ellipse at center, rgba(15,23,42,0.34) 0%, ${item.brandColor}28 58%, transparent 100%)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

interface ServiceFloatingOrbsProps {
  techStack: ServiceOrbItem[];
  accentColor: string;
  darkSurface: boolean;
  reducedMotion: boolean;
}

export default function ServiceFloatingOrbs({
  techStack,
  accentColor,
  darkSurface,
  reducedMotion,
}: ServiceFloatingOrbsProps) {
  return (
    <div
      className="flex flex-wrap items-end justify-center gap-3 sm:gap-4"
      aria-label="Interactive technology stack icons"
    >
      {techStack.map((item, idx) => (
        <PlayableTechOrb
          key={`${item.logo}-${item.label}`}
          item={item}
          index={idx}
          accentColor={accentColor}
          darkSurface={darkSurface}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}
