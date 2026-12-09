import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { assetUrl } from "../../components/data/siteData";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore } from "../../components/store/useAppStore";
import {
  contactOffices,
  type ContactOfficeLocation,
} from "../03-LocationsMap/data";
import { contactHeroData } from "./data";

interface GlobePinConfig {
  officeId: string;
  shortCity: string;
  countryCode: string;
  pinX: number;
  pinY: number;
  tagX: number;
  tagY: number;
}

const GLOBE_PINS: GlobePinConfig[] = [
  {
    officeId: "uae",
    shortCity: "Dubai",
    countryCode: "UAE",
    pinX: 41.5,
    pinY: 44.5,
    tagX: 16,
    tagY: 24,
  },
  {
    officeId: "india",
    shortCity: "Hyderabad",
    countryCode: "IN",
    pinX: 49.5,
    pinY: 48,
    tagX: 74,
    tagY: 18,
  },
  {
    officeId: "malaysia",
    shortCity: "Kuala Lumpur",
    countryCode: "MY",
    pinX: 57.5,
    pinY: 53.5,
    tagX: 83,
    tagY: 64,
  },
  {
    officeId: "sri-lanka",
    shortCity: "Kandy",
    countryCode: "LK",
    pinX: 50.5,
    pinY: 56,
    tagX: 18,
    tagY: 73,
  },
];

export default function ContactHeroGlobe() {
  const reducedMotion = useReducedMotion();
  const theme = useAppStore((s) => s.theme);
  const [activeId, setActiveId] = useState<string>("malaysia");

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 160, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const activeOffice: ContactOfficeLocation =
    contactOffices.find((o) => o.id === activeId) ?? contactOffices[0];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5);
    my.set((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5);
  }

  function handlePointerLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative mx-auto flex w-full max-w-[540px] flex-col items-center select-none">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 1100 }}
        className="relative aspect-[4/3] w-full max-w-[500px]"
      >
        <motion.div
          style={{
            rotateX: reducedMotion ? 0 : rotateX,
            rotateY: reducedMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative h-full w-full"
        >
          <motion.img
            src={assetUrl(contactHeroData.image)}
            alt={contactHeroData.imageAlt}
            animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={
              theme === "light"
                ? {
                    maskImage:
                      "radial-gradient(circle at 50% 50%, black 42%, transparent 66%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at 50% 50%, black 42%, transparent 66%)",
                  }
                : {
                    maskImage:
                      "radial-gradient(circle at 50% 50%, black 48%, transparent 72%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at 50% 50%, black 48%, transparent 72%)",
                  }
            }
            className="pointer-events-none h-full w-full scale-[1.08] object-contain brightness-[1.06] contrast-[1.04] mix-blend-multiply dark:brightness-100 dark:contrast-100 dark:mix-blend-normal"
          />

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          >
            {GLOBE_PINS.map((pin) => {
              const isActive = pin.officeId === activeId;
              const office = contactOffices.find((o) => o.id === pin.officeId);
              const strokeColor = isActive
                ? office?.accent ?? "#1D4ED8"
                : theme === "dark"
                  ? "rgba(148,163,184,0.35)"
                  : "rgba(15,23,42,0.2)";
              return (
                <line
                  key={`line-${pin.officeId}`}
                  x1={pin.pinX}
                  y1={pin.pinY}
                  x2={pin.tagX}
                  y2={pin.tagY}
                  stroke={strokeColor}
                  strokeWidth={isActive ? "0.45" : "0.28"}
                  strokeDasharray={isActive ? undefined : "1.2 1.2"}
                />
              );
            })}
          </svg>

          {GLOBE_PINS.map((pin) => {
            const isActive = pin.officeId === activeId;
            const office = contactOffices.find((o) => o.id === pin.officeId);
            const accent = office?.accent ?? "#1D4ED8";

            return (
              <div key={pin.officeId}>
                <button
                  type="button"
                  onClick={() => setActiveId(pin.officeId)}
                  onMouseEnter={() => setActiveId(pin.officeId)}
                  aria-label={`Select ${pin.shortCity}, ${pin.countryCode} office`}
                  aria-pressed={isActive}
                  style={{ left: `${pin.pinX}%`, top: `${pin.pinY}%` }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2"
                >
                  {isActive && !reducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 2.6], opacity: [0.75, 0] }}
                      transition={{
                        duration: 1.7,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      style={{ backgroundColor: accent }}
                      className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 rounded-full"
                    />
                  )}
                  <span
                    style={{
                      backgroundColor: isActive ? accent : "#FFFFFF",
                      borderColor: accent,
                    }}
                    className={`relative block rounded-full border-2 shadow-sm transition-transform duration-200 ${
                      isActive ? "h-3.5 w-3.5 scale-110" : "h-2.5 w-2.5 hover:scale-125"
                    }`}
                  />
                </button>

                <motion.button
                  type="button"
                  onClick={() => setActiveId(pin.officeId)}
                  onMouseEnter={() => setActiveId(pin.officeId)}
                  whileHover={reducedMotion ? undefined : { scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  style={{ left: `${pin.tagX}%`, top: `${pin.tagY}%` }}
                  className={`absolute z-30 inline-flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold whitespace-nowrap transition-all sm:text-[12px] ${
                    isActive
                      ? "bg-[#0F172A] text-white shadow-[0_12px_26px_-8px_rgba(15,23,42,0.5)] dark:bg-white dark:text-[#0F172A]"
                      : "bg-white/95 text-[#0F172A] shadow-[0_8px_20px_-8px_rgba(15,23,42,0.22)] hover:text-[#1D4ED8] dark:bg-slate-900/90 dark:text-slate-100"
                  }`}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: accent }}
                    aria-hidden="true"
                  />
                  <span>{pin.shortCity}</span>
                  <span
                    className={`text-[10px] font-semibold ${
                      isActive
                        ? "text-slate-300 dark:text-slate-600"
                        : "text-[#64748B] dark:text-slate-400"
                    }`}
                  >
                    {pin.countryCode}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="-mt-3 w-full max-w-[460px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeOffice.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="rounded-2xl bg-white/92 p-4 shadow-[0_18px_42px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md dark:bg-slate-900/88"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white"
                  style={{ backgroundColor: activeOffice.accent }}
                >
                  <LocationOnOutlinedIcon
                    sx={{ fontSize: 17 }}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                      {activeOffice.city}, {activeOffice.country}
                    </span>
                  </div>
                  <div
                    className="text-[11.5px] font-semibold"
                    style={{ color: activeOffice.accent }}
                  >
                    {activeOffice.role}
                  </div>
                </div>
              </div>

              <a
                href={activeOffice.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white dark:bg-slate-800 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-white"
              >
                <span>Maps</span>
                <ArrowOutwardIcon sx={{ fontSize: 12 }} aria-hidden="true" />
              </a>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
