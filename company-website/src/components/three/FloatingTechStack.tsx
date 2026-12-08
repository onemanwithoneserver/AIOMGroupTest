import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { TechBrandLogo, type TechLogoKey } from "./TechBrandLogos";

export interface FloatingTechItem {
  id: TechLogoKey;
  label: string;
  brandColor: string;
}

const ROBOT_TECH_STACKS: Record<string, FloatingTechItem[]> = {
  healthcare: [
    { id: "react", label: "React", brandColor: "#00D8FF" },
    { id: "typescript", label: "TypeScript", brandColor: "#3178C6" },
    { id: "python", label: "Python", brandColor: "#3776AB" },
    { id: "postgresql", label: "PostgreSQL", brandColor: "#336791" },
    { id: "nodejs", label: "Node.js", brandColor: "#539E43" },
    { id: "docker", label: "Docker", brandColor: "#2496ED" },
  ],
  it: [
    { id: "typescript", label: "TypeScript", brandColor: "#3178C6" },
    { id: "react", label: "React", brandColor: "#00D8FF" },
    { id: "spring", label: "Spring Boot", brandColor: "#6DB33F" },
    { id: "dotnet", label: ".NET Core", brandColor: "#512BD4" },
    { id: "sap", label: "SAP", brandColor: "#0FAAFF" },
    { id: "postgresql", label: "PostgreSQL", brandColor: "#336791" },
  ],
  cloud: [
    { id: "aws", label: "AWS", brandColor: "#FF9900" },
    { id: "azure", label: "Microsoft Azure", brandColor: "#0078D4" },
    { id: "gcp", label: "Google Cloud", brandColor: "#4285F4" },
    { id: "kubernetes", label: "Kubernetes", brandColor: "#326CE5" },
    { id: "docker", label: "Docker", brandColor: "#2496ED" },
    { id: "postgresql", label: "PostgreSQL", brandColor: "#336791" },
  ],
  ai: [
    { id: "python", label: "Python", brandColor: "#3776AB" },
    { id: "tensorflow", label: "TensorFlow", brandColor: "#FF6F00" },
    { id: "pytorch", label: "PyTorch", brandColor: "#EE4C2C" },
    { id: "graphql", label: "GraphQL", brandColor: "#E10098" },
    { id: "mongodb", label: "MongoDB", brandColor: "#47A248" },
    { id: "aws", label: "AWS", brandColor: "#FF9900" },
  ],
  biosecurity: [
    { id: "pytorch", label: "PyTorch Vision", brandColor: "#EE4C2C" },
    { id: "tensorflow", label: "TensorFlow", brandColor: "#FF6F00" },
    { id: "docker", label: "Docker", brandColor: "#2496ED" },
    { id: "kubernetes", label: "Kubernetes", brandColor: "#326CE5" },
    { id: "azure", label: "Azure IoT", brandColor: "#0078D4" },
    { id: "aws", label: "AWS", brandColor: "#FF9900" },
  ],
};

const BOUNCE_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 10,
  mass: 0.65,
};

interface OrbitingTechOrbProps {
  item: FloatingTechItem;
  index: number;
  total: number;
  stageSize: { width: number; height: number };
  accentColor: string;
  theme: "light" | "dark";
  reducedMotion: boolean;
}

function OrbitingTechOrb({
  item,
  index,
  total,
  stageSize,
  accentColor,
  theme,
  reducedMotion,
}: OrbitingTechOrbProps) {
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [isFront, setIsFront] = useState(index % 2 === 0);
  const [clickPulse, setClickPulse] = useState(0);

  // Orbit simulation clock & plane MotionValues (updates at 60fps without re-renders)
  const orbitAngleRef = useRef((index / Math.max(1, total)) * Math.PI * 2);
  const frontRef = useRef(isFront);

  const orbitX = useMotionValue(0);
  const orbitY = useMotionValue(0);
  const depthScale = useMotionValue(1);
  const depthOpacity = useMotionValue(1);
  const bobOffset = useMotionValue(0);

  // Playful spring interactions: hover lift, cursor nudge, click jump + spin
  const rawHoverLift = useMotionValue(0);
  const rawHoverScale = useMotionValue(1);
  const rawNudgeX = useMotionValue(0);
  const rawSpin = useMotionValue(0);

  const springLift = useSpring(rawHoverLift, {
    stiffness: 330,
    damping: 9,
    mass: 0.65,
  });
  const springScale = useSpring(rawHoverScale, {
    stiffness: 360,
    damping: 10,
    mass: 0.6,
  });
  const springNudgeX = useSpring(rawNudgeX, {
    stiffness: 280,
    damping: 11,
    mass: 0.6,
  });
  const springSpin = useSpring(rawSpin, {
    stiffness: 240,
    damping: 12,
    mass: 0.7,
  });

  // Floor ball shade tracks lift height inversely
  const shadeScaleX = useTransform(springLift, [-28, 0], [0.58, 1]);
  const shadeScaleY = useTransform(springLift, [-28, 0], [0.64, 1]);
  const shadeOpacity = useTransform(springLift, [-28, 0], [0.32, 0.85]);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const isPaused = hovered || dragging || reducedMotion;
    if (!isPaused) {
      orbitAngleRef.current += dt * 0.42;
    }

    const angle = orbitAngleRef.current;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    // Elliptical 3D orbit crossing in front of & behind the robot's lower torso/pedestal
    const rx = Math.max(118, stageSize.width * 0.43);
    const ry = Math.max(28, stageSize.height * 0.115);

    orbitX.set(cosA * rx);
    orbitY.set(sinA * ry + Math.cos(angle * 2 + index) * 4);

    if (!reducedMotion && !hovered && !dragging) {
      bobOffset.set(Math.sin(angle * 3 + index * 1.1) * 5);
    } else if (reducedMotion) {
      bobOffset.set(0);
    }

    const depth = (sinA + 1) * 0.5; // 0 = far back behind robot, 1 = front foreground
    depthScale.set(0.74 + depth * 0.34);
    depthOpacity.set(0.72 + depth * 0.28);

    const nextFront = sinA >= -0.08;
    if (nextFront !== frontRef.current) {
      frontRef.current = nextFront;
      setIsFront(nextFront);
    }
  });

  // Settle click jump after bounce peak
  useEffect(() => {
    if (clickPulse === 0) return;
    const timer = window.setTimeout(() => {
      rawHoverLift.set(hovered ? -18 : 0);
      rawHoverScale.set(hovered ? 1.2 : 1);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [clickPulse, hovered, rawHoverLift, rawHoverScale]);

  function handlePointerEnter() {
    setHovered(true);
    if (!reducedMotion) {
      rawHoverLift.set(-18);
      rawHoverScale.set(1.22);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion || dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ry = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    rawNudgeX.set(rx * 14);
    rawHoverLift.set(-18 - ry * 12);
  }

  function handlePointerLeave() {
    setHovered(false);
    rawHoverLift.set(0);
    rawNudgeX.set(0);
    rawHoverScale.set(1);
  }

  function handleClickPlay() {
    if (dragging) return;
    setClickPulse((c) => c + 1);
    if (!reducedMotion) {
      rawSpin.set(rawSpin.get() + 360);
      rawHoverLift.set(-28);
      rawHoverScale.set(1.3);
    }
  }

  const orbBg =
    theme === "dark"
      ? "radial-gradient(circle at 30% 25%, rgba(45,62,98,0.96) 0%, rgba(17,27,52,0.95) 68%, rgba(9,16,34,0.98) 100%)"
      : "radial-gradient(circle at 30% 24%, #ffffff 0%, #f3f7ff 62%, #dce7fa 100%)";

  const orbShadow = hovered || dragging
    ? `0 18px 32px -6px ${item.brandColor}48, 0 0 0 2px ${item.brandColor}60, inset 0 2px 4px rgba(255,255,255,${theme === "dark" ? 0.28 : 0.96}), inset 0 -4px 10px ${item.brandColor}30`
    : `0 10px 20px -6px rgba(15,23,42,${theme === "dark" ? 0.52 : 0.16}), 0 0 0 1px rgba(${theme === "dark" ? "255,255,255,0.16" : "203,213,225,0.75"}), inset 0 2px 4px rgba(255,255,255,${theme === "dark" ? 0.22 : 0.92}), inset 0 -3px 8px ${item.brandColor}24`;

  return (
    <motion.div
      style={{
        left: "50%",
        top: "56%",
        x: orbitX,
        y: orbitY,
        scale: depthScale,
        opacity: depthOpacity,
        zIndex: dragging || hovered ? 32 : isFront ? 24 : 5,
      }}
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        drag={!reducedMotion}
        dragSnapToOrigin
        dragElastic={0.45}
        dragTransition={{ bounceStiffness: 380, bounceDamping: 11 }}
        onDragStart={() => {
          setDragging(true);
          rawHoverScale.set(1.24);
          rawHoverLift.set(-22);
        }}
        onDragEnd={() => {
          setDragging(false);
          rawHoverScale.set(hovered ? 1.2 : 1);
          rawHoverLift.set(hovered ? -18 : 0);
        }}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClickPlay}
        className="relative flex cursor-grab flex-col items-center px-2 pt-3 pb-1 active:cursor-grabbing"
        aria-label={`${item.label} technology — hover, drag, or click to bounce`}
      >
        <AnimatePresence>
          {(hovered || dragging) && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.88 }}
              animate={{ opacity: 1, y: -4, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.9 }}
              transition={BOUNCE_SPRING}
              style={{ borderColor: `${accentColor}55` }}
              className="pointer-events-none absolute -top-6 z-40 whitespace-nowrap rounded-full border bg-white/95 px-2.5 py-0.5 text-[10.5px] font-bold tracking-tight text-[#0F172A] shadow-sm dark:bg-slate-900/95 dark:text-white"
            >
              {item.label}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bouncy hover lift, drag response & click spin */}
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
            style={{
              ...(reducedMotion
                ? undefined
                : {
                    y: bobOffset,
                    rotate: springSpin,
                  }),
              background: orbBg,
              boxShadow: orbShadow,
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-shadow duration-200 sm:h-11 sm:w-11 lg:h-[48px] lg:w-[48px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[10%] left-[18%] h-[28%] w-[52%] rounded-full bg-white/75 blur-[1px] dark:bg-white/20"
            />
            <TechBrandLogo
              id={item.id}
              className="relative z-10 h-5 w-5 sm:h-[22px] sm:w-[22px] lg:h-[25px] lg:w-[25px]"
            />
          </motion.div>
        </motion.div>

        {/* Floor Ball Shade Beneath Each Orb */}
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
          className="pointer-events-none mt-2 flex justify-center sm:mt-2.5"
        >
          <div
            className="h-[9px] w-8 rounded-full blur-[3.5px] sm:h-[11px] sm:w-10 lg:w-11"
            style={{
              background:
                theme === "dark"
                  ? `radial-gradient(ellipse at center, rgba(2,6,23,0.85) 0%, ${item.brandColor}35 55%, transparent 100%)`
                  : `radial-gradient(ellipse at center, rgba(15,23,42,0.34) 0%, ${item.brandColor}28 55%, transparent 100%)`,
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

interface FloatingTechStackProps {
  robotId: string;
  accentColor: string;
  theme: "light" | "dark";
  reducedMotion: boolean;
}

export default function FloatingTechStack({
  robotId,
  accentColor,
  theme,
  reducedMotion,
}: FloatingTechStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 540, height: 505 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stack = ROBOT_TECH_STACKS[robotId] ?? ROBOT_TECH_STACKS.healthcare;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0"
      aria-label="Interactive floating technologies powering this capability"
    >
      <AnimatePresence>
        {stack.map((item, idx) => (
          <OrbitingTechOrb
            key={`${robotId}-${item.id}`}
            item={item}
            index={idx}
            total={stack.length}
            stageSize={stageSize}
            accentColor={accentColor}
            theme={theme}
            reducedMotion={reducedMotion}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
