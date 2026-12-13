import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import {
  TechBrandLogo,
  type TechLogoKey,
} from "../../components/three/TechBrandLogos";

interface TechCandyDef {
  id: TechLogoKey;
  label: string;
  category: string;
  brandColor: string;
  serviceId: ServiceId;
}

const TECH_CANDIES: TechCandyDef[] = [
  { id: "react", label: "React", category: "Web Development", brandColor: "#00D8FF", serviceId: "web" },
  { id: "python", label: "Python", category: "AI Solutions", brandColor: "#3776AB", serviceId: "ai" },
  { id: "typescript", label: "TypeScript", category: "Software Engineering", brandColor: "#3178C6", serviceId: "software" },
  { id: "aws", label: "AWS", category: "Cloud Services", brandColor: "#FF9900", serviceId: "cloud" },
  { id: "go", label: "Go", category: "Cloud Services", brandColor: "#00ADD8", serviceId: "cloud" },
  { id: "rust", label: "Rust", category: "Cybersecurity", brandColor: "#E43717", serviceId: "cybersecurity" },
  { id: "kubernetes", label: "Kubernetes", category: "Cloud Services", brandColor: "#326CE5", serviceId: "cloud" },
  { id: "pytorch", label: "PyTorch", category: "AI Solutions", brandColor: "#EE4C2C", serviceId: "ai" },
  { id: "javascript", label: "JavaScript", category: "Web Development", brandColor: "#EAB308", serviceId: "web" },
  { id: "java", label: "Java", category: "Software Engineering", brandColor: "#EA580C", serviceId: "software" },
  { id: "docker", label: "Docker", category: "Cloud Services", brandColor: "#2496ED", serviceId: "cloud" },
  { id: "flutter", label: "Flutter", category: "Mobile Apps", brandColor: "#027DFD", serviceId: "mobile" },
  { id: "swift", label: "Swift", category: "Mobile Apps", brandColor: "#F05138", serviceId: "mobile" },
  { id: "nextjs", label: "Next.js", category: "Web Development", brandColor: "#0F172A", serviceId: "web" },
  { id: "nodejs", label: "Node.js", category: "Web Development", brandColor: "#539E43", serviceId: "web" },
  { id: "tensorflow", label: "TensorFlow", category: "AI Solutions", brandColor: "#FF6F00", serviceId: "ai" },
  { id: "azure", label: "Microsoft Azure", category: "Cloud Services", brandColor: "#0078D4", serviceId: "cloud" },
  { id: "gcp", label: "Google Cloud", category: "Cloud Services", brandColor: "#4285F4", serviceId: "cloud" },
  { id: "terraform", label: "Terraform", category: "Cloud Services", brandColor: "#7B42BC", serviceId: "cloud" },
  { id: "postgresql", label: "PostgreSQL", category: "Data Engineering", brandColor: "#336791", serviceId: "data" },
  { id: "redis", label: "Redis", category: "Data Engineering", brandColor: "#DC382D", serviceId: "data" },
  { id: "mongodb", label: "MongoDB", category: "Data Engineering", brandColor: "#47A248", serviceId: "data" },
  { id: "spring", label: "Spring Boot", category: "Software Engineering", brandColor: "#6DB33F", serviceId: "software" },
  { id: "dotnet", label: ".NET Core", category: "Software Engineering", brandColor: "#512BD4", serviceId: "software" },
  { id: "graphql", label: "GraphQL", category: "Software Engineering", brandColor: "#E10098", serviceId: "software" },
  { id: "git", label: "Git", category: "DevOps & Tooling", brandColor: "#F05032", serviceId: "software" },
  { id: "figma", label: "Figma", category: "UI/UX Design", brandColor: "#A259FF", serviceId: "uiux" },
  { id: "sap", label: "SAP", category: "Enterprise Systems", brandColor: "#0FAAFF", serviceId: "software" },
];

interface DomeSlot {
  x: number;
  y: number;
  rotate: number;
  z: number;
}

const DOME_SLOTS: DomeSlot[] = [
  { x: 25, y: 74, rotate: -14, z: 4 },
  { x: 38, y: 80, rotate: 9, z: 5 },
  { x: 51, y: 82, rotate: -6, z: 5 },
  { x: 64, y: 79, rotate: 12, z: 5 },
  { x: 76, y: 73, rotate: -11, z: 4 },
  { x: 16, y: 60, rotate: -18, z: 3 },
  { x: 30, y: 62, rotate: 11, z: 4 },
  { x: 44, y: 65, rotate: -9, z: 4 },
  { x: 58, y: 65, rotate: 7, z: 4 },
  { x: 71, y: 61, rotate: -15, z: 4 },
  { x: 84, y: 59, rotate: 16, z: 3 },
  { x: 19, y: 45, rotate: 14, z: 2 },
  { x: 34, y: 47, rotate: -12, z: 3 },
  { x: 49, y: 49, rotate: 5, z: 3 },
  { x: 64, y: 47, rotate: -8, z: 3 },
  { x: 80, y: 44, rotate: 13, z: 2 },
  { x: 27, y: 31, rotate: -10, z: 2 },
  { x: 42, y: 33, rotate: 12, z: 2 },
  { x: 57, y: 33, rotate: -7, z: 2 },
  { x: 72, y: 30, rotate: 15, z: 2 },
  { x: 39, y: 20, rotate: -6, z: 1 },
  { x: 58, y: 19, rotate: 10, z: 1 },
];

interface FloorBallMeta {
  uid: number;
  tech: TechCandyDef;
}

interface FloorBallPhysics {
  uid: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  enteredFloor: boolean;
  bouncedOnce: boolean;
  rollKick: number;
}

const BALL_SIZE = 48;
const BALL_RADIUS = BALL_SIZE / 2;
const FLOOR_STAGE_HEIGHT = 74;
const FLOOR_Y = FLOOR_STAGE_HEIGHT - BALL_RADIUS - 8;
const CHUTE_SPAWN_Y = -28;
const MAX_FLOOR_BALLS = 6;
const AUTO_RESET_IDLE_MS = 6500;

export default function ServiceHeroCapabilities() {
  const reducedMotion = useReducedMotion();
  const theme = useAppStore((s) => s.theme);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);

  const floorRef = useRef<HTMLDivElement>(null);
  const ballElMapRef = useRef<Map<number, HTMLButtonElement>>(new Map());
  const shadowElMapRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const physicsRef = useRef<FloorBallPhysics[]>([]);
  const uidCounterRef = useRef(0);
  const domeOffsetRef = useRef(0);
  const hoverDirIdxRef = useRef(0);
  const pointerActiveRef = useRef(false);
  const dispensingRef = useRef(false);
  const hasAutoDroppedRef = useRef(false);
  const idleResetTimerRef = useRef<number | null>(null);
  const pendingTimersRef = useRef<number[]>([]);

  const [floorBalls, setFloorBalls] = useState<FloorBallMeta[]>([]);
  const [dispensing, setDispensing] = useState(false);
  const [domeOffset, setDomeOffset] = useState(0);
  const [domeScatter, setDomeScatter] = useState<
    Record<number, { x: number; y: number; rot: number; scale?: number; opacity?: number }>
  >({});

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      pendingTimersRef.current = pendingTimersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    pendingTimersRef.current.push(id);
    return id;
  }, []);

  const scheduleAutoReset = useCallback(() => {
    const armTimer = () => {
      if (idleResetTimerRef.current !== null) {
        window.clearTimeout(idleResetTimerRef.current);
        idleResetTimerRef.current = null;
      }
      idleResetTimerRef.current = window.setTimeout(() => {
        idleResetTimerRef.current = null;
        if (pointerActiveRef.current) {
          armTimer();
          return;
        }
        if (physicsRef.current.length <= 1) return;
        const latestBody = physicsRef.current[physicsRef.current.length - 1];
        if (!latestBody) return;
        physicsRef.current = [latestBody];
        setFloorBalls((prev) =>
          prev.length > 1 ? [prev[prev.length - 1]] : prev
        );
      }, AUTO_RESET_IDLE_MS);
    };
    armTimer();
  }, []);

  useEffect(() => {
    return () => {
      if (idleResetTimerRef.current !== null) {
        window.clearTimeout(idleResetTimerRef.current);
      }
      pendingTimersRef.current.forEach((id) => window.clearTimeout(id));
      pendingTimersRef.current = [];
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      const stageWidth = floorRef.current?.clientWidth || 480;
      const minX = BALL_RADIUS + 10;
      const maxX = Math.max(minX + 12, stageWidth - BALL_RADIUS - 10);
      const minY = -22;
      const balls = physicsRef.current;

      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        if (!reducedMotion) {
          b.vy += 1240 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.rot += b.vRot * dt;

          if (!b.enteredFloor && b.y >= 10) {
            b.enteredFloor = true;
          }

          if (b.y >= FLOOR_Y) {
            b.y = FLOOR_Y;
            if (!b.bouncedOnce) {
              b.bouncedOnce = true;
              b.vx += b.rollKick;
            }
            if (Math.abs(b.vy) > 52) {
              b.vy = -b.vy * 0.54;
            } else {
              b.vy = 0;
            }
            b.vx *= Math.pow(0.24, dt);
            b.vRot = b.vx * 2.15;
          } else {
            b.vx *= Math.pow(0.95, dt);
          }

          if (b.enteredFloor && b.y < minY) {
            b.y = minY;
            b.vy = Math.abs(b.vy) * 0.45;
          }

          if (b.x < minX) {
            b.x = minX;
            b.vx = Math.abs(b.vx) * 0.72;
            b.vRot = b.vx * 2.2;
          } else if (b.x > maxX) {
            b.x = maxX;
            b.vx = -Math.abs(b.vx) * 0.72;
            b.vRot = b.vx * 2.2;
          }

          if (Math.abs(b.vx) < 2.2 && b.y >= FLOOR_Y) {
            b.vx = 0;
            b.vRot = 0;
          }
        } else {
          b.enteredFloor = true;
          b.bouncedOnce = true;
          b.y = FLOOR_Y;
          b.x = Math.min(maxX, Math.max(minX, b.x));
        }
      }

      if (!reducedMotion) {
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i];
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;
            const minDist = BALL_SIZE + 3;
            if (distSq > 0.001 && distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq);
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.52;

              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              const relVx = b.vx - a.vx;
              const relVy = b.vy - a.vy;
              const velAlongNormal = relVx * nx + relVy * ny;
              if (velAlongNormal < 0) {
                const impulse = -0.84 * velAlongNormal;
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                b.vx += impulse * nx;
                b.vy += impulse * ny;
              }
            }
          }
        }
      }

      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        const el = ballElMapRef.current.get(b.uid);
        if (el) {
          const exitProgress = Math.max(
            0,
            Math.min(1, (b.y - CHUTE_SPAWN_Y) / 32)
          );
          const scale = 0.72 + exitProgress * 0.28;
          el.style.transform = `translate3d(${b.x - BALL_RADIUS}px, ${b.y - BALL_RADIUS}px, 0) scale(${scale}) rotate(${b.rot}deg)`;
          el.style.opacity = String(Math.min(1, 0.35 + exitProgress * 0.65));
        }
        const shadowEl = shadowElMapRef.current.get(b.uid);
        if (shadowEl) {
          const heightAboveFloor = Math.max(0, FLOOR_Y - b.y);
          const exitProgress = Math.max(
            0,
            Math.min(1, (b.y - CHUTE_SPAWN_Y) / 40)
          );
          const factor = Math.max(0.38, 1 - heightAboveFloor / 130);
          shadowEl.style.transform = `translate3d(${b.x - 22}px, 0, 0) scaleX(${factor}) scaleY(${0.66 + factor * 0.34})`;
          shadowEl.style.opacity = String(exitProgress * Math.max(0.2, factor * 0.78));
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const triggerDispense = useCallback(
    (isAutoInitial = false) => {
      if (dispensingRef.current && !isAutoInitial) return;
      dispensingRef.current = true;
      setDispensing(true);

      const nextTech =
        TECH_CANDIES[(2 + domeOffsetRef.current) % TECH_CANDIES.length];

      if (!reducedMotion) {
        const jostle: Record<
          number,
          { x: number; y: number; rot: number; scale?: number; opacity?: number }
        > = {};
        DOME_SLOTS.forEach((_, idx) => {
          if (idx === 2) {
            jostle[idx] = { x: 0, y: 48, rot: 20, scale: 0.7, opacity: 0 };
          } else {
            const dir = idx % 2 === 0 ? 1 : -1;
            jostle[idx] = {
              x: dir * (3 + (idx % 3) * 1.5),
              y: 8 + (idx % 4) * 2.5,
              rot: dir * (12 + (idx % 5) * 4),
              scale: 1,
              opacity: 1,
            };
          }
        });
        setDomeScatter(jostle);
      }

      scheduleTimer(() => {
        const uid = ++uidCounterRef.current;
        const stageWidth = floorRef.current?.clientWidth || 480;
        const chuteX = stageWidth / 2;
        const kickSign = uid % 2 === 0 ? 1 : -1;
        const lateralSpeed = isAutoInitial
          ? 74
          : kickSign * (90 + ((uid * 53) % 130));

        const nextBody: FloorBallPhysics = {
          uid,
          x: chuteX,
          y: reducedMotion ? FLOOR_Y : CHUTE_SPAWN_Y,
          vx: reducedMotion ? 0 : kickSign * 16,
          vy: reducedMotion ? 0 : 42,
          rot: 0,
          vRot: reducedMotion ? 0 : kickSign * 42,
          enteredFloor: reducedMotion,
          bouncedOnce: reducedMotion,
          rollKick: reducedMotion ? 0 : lateralSpeed,
        };

        const nextPhysics = [...physicsRef.current, nextBody];
        if (nextPhysics.length > MAX_FLOOR_BALLS) {
          nextPhysics.shift();
        }
        physicsRef.current = nextPhysics;

        setFloorBalls((prev) => {
          const updated = [...prev, { uid, tech: nextTech }];
          return updated.length > MAX_FLOOR_BALLS
            ? updated.slice(updated.length - MAX_FLOOR_BALLS)
            : updated;
        });

        domeOffsetRef.current = (domeOffsetRef.current + 1) % TECH_CANDIES.length;
        setDomeOffset(domeOffsetRef.current);

        if (!reducedMotion) {
          setDomeScatter({});
        }

        scheduleTimer(() => {
          dispensingRef.current = false;
          setDispensing(false);
        }, reducedMotion ? 20 : 180);

        scheduleAutoReset();
      }, reducedMotion ? 40 : 260);
    },
    [reducedMotion, scheduleAutoReset, scheduleTimer]
  );

  useEffect(() => {
    if (hasAutoDroppedRef.current) return;
    const startId = window.setTimeout(() => {
      if (hasAutoDroppedRef.current) return;
      hasAutoDroppedRef.current = true;
      triggerDispense(true);
    }, reducedMotion ? 60 : 480);
    return () => window.clearTimeout(startId);
  }, [reducedMotion, triggerDispense]);

  function handleFloorBallHover(
    uid: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) {
    scheduleAutoReset();
    if (reducedMotion) return;

    const body = physicsRef.current.find((b) => b.uid === uid);
    const floorRect = floorRef.current?.getBoundingClientRect();
    if (!body || !floorRect) return;

    const cursorX = e.clientX - floorRect.left;
    const cursorY = e.clientY - floorRect.top;
    const dx = body.x - cursorX;
    const dy = body.y - cursorY;

    const directionAngles = [
      -Math.PI * 0.2,
      -Math.PI * 0.8,
      -Math.PI * 0.34,
      -Math.PI * 0.66,
      -Math.PI * 0.14,
      -Math.PI * 0.86,
      -Math.PI * 0.44,
      -Math.PI * 0.56,
    ];
    const presetAngle =
      directionAngles[hoverDirIdxRef.current % directionAngles.length];
    hoverDirIdxRef.current += 1;

    const awayBias =
      Math.abs(dx) > 4
        ? Math.sign(dx)
        : Math.cos(presetAngle) >= 0
          ? 1
          : -1;
    const speedX = awayBias * (245 + (hoverDirIdxRef.current % 4) * 68);
    const speedY =
      -(310 + (hoverDirIdxRef.current % 3) * 76) + (dy > 0 ? -42 : 0);

    body.vx = speedX;
    body.vy = speedY;
    body.vRot = speedX * 2.6;
  }

  function handleDomeBallHover(slotIdx: number) {
    if (reducedMotion) return;
    const angles = [
      { x: 18, y: -15, rot: 30 },
      { x: -19, y: -13, rot: -34 },
      { x: 15, y: 13, rot: 26 },
      { x: -16, y: 14, rot: -28 },
      { x: 2, y: -20, rot: 38 },
      { x: 20, y: -7, rot: -24 },
      { x: -20, y: -6, rot: 22 },
      { x: 12, y: -18, rot: -30 },
    ];
    const pick = angles[(hoverDirIdxRef.current + slotIdx) % angles.length];
    hoverDirIdxRef.current += 1;
    setDomeScatter((prev) => ({
      ...prev,
      [slotIdx]: pick,
    }));
  }

  function handleDomeBallLeave(slotIdx: number) {
    setDomeScatter((prev) => {
      if (!prev[slotIdx]) return prev;
      const next = { ...prev };
      delete next[slotIdx];
      return next;
    });
  }

  function handleSelectTechService(tech: TechCandyDef) {
    setSelectedServiceId(tech.serviceId);
    document
      .getElementById(`service-${tech.serviceId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const orbBg =
    theme === "dark"
      ? "radial-gradient(circle at 34% 26%, rgba(30,45,84,0.98) 0%, rgba(15,24,48,0.98) 58%, rgba(6,10,24,0.99) 100%)"
      : "radial-gradient(circle at 30% 22%, #ffffff 0%, #f4f8ff 60%, #dae6fb 100%)";

  const orbBoxShadow = (brandColor: string, isFloor: boolean) => {
    if (theme === "dark") {
      return `${isFloor ? "0 12px 22px -6px" : "0 8px 16px -5px"} rgba(2,6,23,0.78), 0 0 0 1px ${brandColor}44, inset 0 1px 2px rgba(148,163,184,0.16), inset 0 -4px 8px rgba(2,6,23,0.72), inset 0 -2px 5px ${brandColor}24`;
    }
    return `${isFloor ? "0 12px 22px -6px" : "0 7px 14px -4px"} rgba(15,23,42,${isFloor ? 0.22 : 0.2}), 0 0 0 1.5px ${brandColor}${isFloor ? "58" : "50"}, inset 0 2px 4px rgba(255,255,255,${isFloor ? 0.95 : 0.92}), inset 0 -${isFloor ? 4 : 3}px ${isFloor ? 8 : 6}px ${brandColor}${isFloor ? "28" : "24"}`;
  };

  return (
    <div
      className="relative mx-auto flex w-full max-w-[560px] flex-col items-center select-none"
      onPointerEnter={() => {
        pointerActiveRef.current = true;
      }}
      onPointerLeave={() => {
        pointerActiveRef.current = false;
        scheduleAutoReset();
      }}
    >
      <div className="relative flex w-full flex-col items-center">
        <div
          aria-hidden="true"
          className="relative z-20 flex flex-col items-center"
        >
          <div className="h-3.5 w-3.5 rounded-full border border-white/80 bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#CBD5E1_55%,#64748B_100%)] shadow-[0_2px_6px_rgba(15,23,42,0.28)]" />
          <div className="-mt-1 h-2 w-10 rounded-t-full bg-[linear-gradient(90deg,#94A3B8_0%,#F8FAFC_45%,#64748B_100%)]" />
          <div className="h-5 w-36 rounded-t-[14px] rounded-b-[4px] border border-white/45 bg-[linear-gradient(180deg,#2563EB_0%,#1D4ED8_58%,#132D6B_100%)] shadow-[0_6px_14px_-4px_rgba(15,23,42,0.35),inset_0_2px_3px_rgba(255,255,255,0.45)] sm:w-44" />
        </div>

        <div
          className="relative z-10 -mt-1.5 h-[232px] w-[280px] overflow-hidden rounded-[50%] border-[2.5px] border-white/90 shadow-[inset_0_16px_38px_rgba(255,255,255,0.92),inset_0_-20px_34px_rgba(29,78,216,0.16),0_26px_48px_-16px_rgba(15,23,42,0.22)] dark:border-white/25 dark:shadow-[inset_0_14px_32px_rgba(255,255,255,0.16),inset_0_-20px_36px_rgba(2,6,23,0.72),0_26px_48px_-14px_rgba(2,6,23,0.6)] sm:h-[276px] sm:w-[336px] lg:h-[288px] lg:w-[350px]"
          style={{
            background:
              theme === "dark"
                ? "radial-gradient(circle at 30% 22%, rgba(56,189,248,0.2) 0%, rgba(15,23,42,0.52) 64%, rgba(2,6,23,0.78) 100%)"
                : "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.94) 0%, rgba(238,246,255,0.68) 58%, rgba(214,232,255,0.52) 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-7 z-30 h-24 w-11 -rotate-[26deg] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.08)_100%)] blur-[2px] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.03)_100%)] sm:top-5 sm:left-9 sm:h-28 sm:w-12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-11 z-30 h-5 w-3 rotate-[24deg] rounded-full bg-white/75 blur-[1px] dark:bg-white/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-2 z-20 h-6 rounded-full bg-[#38BDF8]/18 blur-md dark:bg-[#0EA5E9]/20"
          />

          {DOME_SLOTS.map((slot, idx) => {
            const tech = TECH_CANDIES[(idx + domeOffset) % TECH_CANDIES.length];
            const scatter = domeScatter[idx];
            return (
              <motion.button
                key={`dome-slot-${idx}`}
                type="button"
                onPointerEnter={() => handleDomeBallHover(idx)}
                onPointerLeave={() => handleDomeBallLeave(idx)}
                onClick={() => handleSelectTechService(tech)}
                animate={
                  scatter
                    ? {
                        x: scatter.x,
                        y: scatter.y,
                        rotate: slot.rotate + scatter.rot,
                        scale: scatter.scale ?? 1.15,
                        opacity: scatter.opacity ?? 1,
                      }
                    : {
                        x: 0,
                        y: 0,
                        rotate: slot.rotate,
                        scale: 1,
                        opacity: 1,
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 12,
                  mass: 0.62,
                }}
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.y}%`,
                  zIndex: scatter ? 40 : slot.z,
                  background: orbBg,
                  boxShadow: orbBoxShadow(tech.brandColor, false),
                }}
                aria-label={`${tech.label} inside dispenser globe`}
                className="absolute -ml-[20px] -mt-[20px] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full sm:-ml-[22px] sm:-mt-[22px] sm:h-11 sm:w-11"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10%] left-[22%] h-[24%] w-[46%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0)_100%)] blur-[0.8px] dark:bg-[linear-gradient(180deg,rgba(191,219,254,0.13)_0%,rgba(191,219,254,0)_100%)]"
                />
                <TechBrandLogo
                  id={tech.id}
                  className="relative z-10 h-[21px] w-[21px] sm:h-[23px] sm:w-[23px]"
                />
              </motion.button>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="relative z-20 -mt-3 h-4 w-[188px] rounded-[6px] border border-white/80 bg-[linear-gradient(90deg,#94A3B8_0%,#F8FAFC_28%,#CBD5E1_55%,#64748B_82%,#E2E8F0_100%)] shadow-[0_6px_12px_-4px_rgba(15,23,42,0.3)] sm:w-[224px]"
        />

        <div className="relative z-20 flex w-[248px] flex-col items-center rounded-t-[8px] rounded-b-[18px] border border-white/25 bg-[linear-gradient(155deg,#1D4ED8_0%,#12366E_48%,#091D3E_100%)] px-4 pt-4 pb-3.5 text-white shadow-[0_26px_44px_-14px_rgba(9,29,62,0.58),inset_0_1px_1px_rgba(255,255,255,0.35)] sm:w-[278px] sm:px-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-3 left-3 w-7 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%)] blur-[2px]"
          />

          <div className="relative z-10 flex w-full items-center justify-center rounded-[10px] border border-white/30 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(15,23,42,0.34)_100%)] px-4 py-2.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35)] backdrop-blur-xs">
            <button
              type="button"
              onClick={() => triggerDispense(false)}
              disabled={dispensing}
              aria-label="Press red button to drop a technology sphere"
              className="group relative grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-[linear-gradient(145deg,#F8FAFC_0%,#94A3B8_22%,#FFFFFF_45%,#334155_70%,#E2E8F0_88%,#64748B_100%)] p-[5px] shadow-[0_10px_20px_rgba(2,6,23,0.55),inset_0_1px_2px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(15,23,42,0.65)] transition-transform hover:scale-[1.03] disabled:cursor-wait"
            >
              <span className="relative grid h-full w-full place-items-center rounded-full bg-[#240606] p-[2px] shadow-[inset_0_3px_6px_rgba(0,0,0,0.9)]">
                <motion.span
                  animate={
                    dispensing && !reducedMotion
                      ? { y: 2.5, scale: 0.95 }
                      : { y: 0, scale: 1 }
                  }
                  whileTap={reducedMotion ? undefined : { y: 3, scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 460, damping: 22 }}
                  className="relative block h-full w-full rounded-full bg-[radial-gradient(circle_at_36%_26%,#FF6B6B_0%,#EF4444_36%,#DC2626_72%,#991B1B_100%)] shadow-[0_3px_0_#7F1D1D,0_5px_10px_rgba(0,0,0,0.5),inset_0_2px_3px_rgba(255,220,220,0.65),inset_0_-3px_5px_rgba(127,29,29,0.75)] group-hover:brightness-105"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[14%] left-[18%] h-[28%] w-[52%] -rotate-[14deg] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.05)_100%)] blur-[0.8px]"
                  />
                </motion.span>
              </span>
            </button>
          </div>

          <div
            aria-hidden="true"
            className="relative z-10 mt-3 flex h-7 w-20 items-center justify-center overflow-hidden rounded-t-[8px] rounded-b-[5px] border border-white/25 bg-[#040B18] shadow-[inset_0_6px_12px_rgba(0,0,0,0.92)]"
          >
            <motion.div
              animate={{
                rotateX: dispensing ? -68 : 0,
              }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              style={{ transformOrigin: "top" }}
              className="flex h-full w-full items-end justify-center border-b border-white/40 bg-[linear-gradient(180deg,#E2E8F0_0%,#64748B_100%)] pb-1 opacity-90"
            >
              <span className="h-0.5 w-8 rounded-full bg-slate-800/45" />
            </motion.div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative z-10 -mt-1.5 h-3.5 w-[274px] rounded-b-[12px] rounded-t-[4px] border border-white/75 bg-[linear-gradient(90deg,#94A3B8_0%,#F8FAFC_30%,#CBD5E1_60%,#64748B_85%,#E2E8F0_100%)] shadow-[0_14px_24px_-6px_rgba(15,23,42,0.32)] sm:w-[308px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none -mt-1 h-4 w-[290px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.22)_0%,rgba(29,78,216,0.08)_55%,transparent_76%)] blur-[4px] dark:bg-[radial-gradient(ellipse_at_center,rgba(2,6,23,0.7)_0%,rgba(56,189,248,0.1)_58%,transparent_76%)] sm:w-[340px]"
        />

        <div
          ref={floorRef}
          className="relative z-30 -mt-5 h-[74px] w-full overflow-visible"
          aria-label="Dispensed technology spheres — hover to bounce in different directions"
        >
          {floorBalls.map(({ uid, tech }) => (
            <div
              key={`shade-${uid}`}
              ref={(el) => {
                if (el) {
                  shadowElMapRef.current.set(uid, el);
                  const body = physicsRef.current.find((b) => b.uid === uid);
                  if (body) {
                    const exitProgress = Math.max(
                      0,
                      Math.min(1, (body.y - CHUTE_SPAWN_Y) / 40)
                    );
                    el.style.transform = `translate3d(${body.x - 22}px, 0, 0)`;
                    el.style.opacity = String(exitProgress * 0.78);
                  }
                } else {
                  shadowElMapRef.current.delete(uid);
                }
              }}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[4px] left-0 h-[10px] w-[44px] rounded-full blur-[4px]"
              style={{
                background:
                  theme === "dark"
                    ? `radial-gradient(ellipse at center, rgba(2,6,23,0.92) 0%, ${tech.brandColor}48 56%, transparent 100%)`
                    : `radial-gradient(ellipse at center, rgba(15,23,42,0.32) 0%, ${tech.brandColor}34 56%, transparent 100%)`,
              }}
            />
          ))}

          {floorBalls.map(({ uid, tech }) => (
            <button
              key={`ball-${uid}`}
              ref={(el) => {
                if (el) {
                  ballElMapRef.current.set(uid, el);
                  const body = physicsRef.current.find((b) => b.uid === uid);
                  if (body) {
                    const exitProgress = Math.max(
                      0,
                      Math.min(1, (body.y - CHUTE_SPAWN_Y) / 32)
                    );
                    const scale = 0.72 + exitProgress * 0.28;
                    el.style.transform = `translate3d(${body.x - BALL_RADIUS}px, ${body.y - BALL_RADIUS}px, 0) scale(${scale}) rotate(${body.rot}deg)`;
                    el.style.opacity = String(Math.min(1, 0.35 + exitProgress * 0.65));
                  }
                } else {
                  ballElMapRef.current.delete(uid);
                }
              }}
              type="button"
              onPointerEnter={(e) => handleFloorBallHover(uid, e)}
              onClick={() => handleSelectTechService(tech)}
              aria-label={`${tech.label} — hover to bounce or click to view ${tech.category}`}
              style={{
                width: BALL_SIZE,
                height: BALL_SIZE,
                background: orbBg,
                boxShadow: orbBoxShadow(tech.brandColor, true),
              }}
              className="absolute top-0 left-0 z-20 flex cursor-pointer items-center justify-center rounded-full will-change-transform"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[10%] left-[20%] h-[25%] w-[50%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0)_100%)] blur-[1px] dark:bg-[linear-gradient(180deg,rgba(191,219,254,0.14)_0%,rgba(191,219,254,0)_100%)]"
              />
              <TechBrandLogo
                id={tech.id}
                className="relative z-10 h-[25px] w-[25px]"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
