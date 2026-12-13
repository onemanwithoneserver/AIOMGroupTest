import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { BioGateIcon, type BioGateIconKey } from "../shared";

interface SensorModality {
  id: string;
  label: string;
  short: string;
  reading: string;
  detail: string;
  color: string;
  icon: BioGateIconKey;
  angleDeg: number;
  targetSection: string;
}

const SENSOR_MODALITIES: SensorModality[] = [
  {
    id: "thermal",
    label: "Thermal Imaging Array",
    short: "Thermal",
    reading: "36.7°C Nominal",
    detail: "Sub-second non-contact fever & core skin gradient capture.",
    color: "#0284C7",
    icon: "thermal",
    angleDeg: -90,
    targetSection: "biogate-capabilities",
  },
  {
    id: "rgb",
    label: "RGB Optical Stream",
    short: "RGB 60fps",
    reading: "60 fps Locked",
    detail: "Anonymous flow tracking & multi-lane passenger separation.",
    color: "#2563EB",
    icon: "camera",
    angleDeg: -30,
    targetSection: "biogate-capabilities",
  },
  {
    id: "nir",
    label: "NIR / Hyperspectral",
    short: "NIR Spec",
    reading: "Perfusion OK",
    detail: "Multi-spectral tissue oximetry & stress-marker screening.",
    color: "#0D9488",
    icon: "sensors",
    angleDeg: 30,
    targetSection: "biogate-capabilities",
  },
  {
    id: "mmwave",
    label: "mmWave Vital Radar",
    short: "mmWave",
    reading: "16 bpm Resp.",
    detail: "Respiration & cardiopulmonary waveform captured at walk speed.",
    color: "#7C3AED",
    icon: "radar",
    angleDeg: 90,
    targetSection: "biogate-capabilities",
  },
  {
    id: "acoustic",
    label: "Acoustic Cough Array",
    short: "Acoustic",
    reading: "0 Anomaly Flags",
    detail: "Directional respiratory sound classification without PII recording.",
    color: "#059669",
    icon: "acoustic",
    angleDeg: 150,
    targetSection: "biogate-modules",
  },
  {
    id: "global",
    label: "WHO · CDC/ECDC Intel",
    short: "Global AI",
    reading: "HL7 · FHIR Sync",
    detail: "Cross-correlates flight manifests with live pathogen advisories.",
    color: "#0EA5E9",
    icon: "globe",
    angleDeg: 210,
    targetSection: "biogate-ecosystem",
  },
];

const AIRPORT_GATES = [
  { id: "a04", label: "Gate A04 · Intl", flow: "42 pax/min", score: "0.08 Low" },
  { id: "b12", label: "Gate B12 · Transit", flow: "58 pax/min", score: "0.64 Review" },
  { id: "c08", label: "Gate C08 · Long-Haul", flow: "37 pax/min", score: "0.11 Low" },
];

export default function BioGateHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [activeSensorIdx, setActiveSensorIdx] = useState(0);
  const [gateIdx, setGateIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSensor = SENSOR_MODALITIES[activeSensorIdx];
  const activeGate = AIRPORT_GATES[gateIdx];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveSensorIdx((prev) => (prev + 1) % SENSOR_MODALITIES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  const hudSize = compact ? 270 : 316;
  const radiusPct = 39;

  return (
    <div
      className="relative mx-auto flex w-full max-w-[540px] flex-col items-center gap-4 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Gate Switcher Pills */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {AIRPORT_GATES.map((gate, idx) => {
          const isSelected = idx === gateIdx;
          return (
            <button
              key={gate.id}
              type="button"
              onClick={() => setGateIdx(idx)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all ${
                isSelected
                  ? "border-transparent bg-[#0284C7] text-white shadow-sm"
                  : "border-[#CBD5E1]/80 bg-white/90 text-[#334155] hover:border-[#0284C7]/50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isSelected ? "bg-[#5EEAD4]" : "bg-[#0284C7]"
                }`}
              />
              <span>{gate.label}</span>
            </button>
          );
        })}
      </div>

      {/* Circular Conic Radar HUD */}
      <div
        className="platform-dark-console relative flex items-center justify-center rounded-full border border-sky-400/30 bg-[#061326] shadow-[0_28px_68px_-18px_rgba(2,132,199,0.52)]"
        style={{ width: hudSize, height: hudSize }}
      >
        {/* Concentric Sonar Rings */}
        <div className="pointer-events-none absolute inset-4 rounded-full border border-sky-400/20" />
        <div className="pointer-events-none absolute inset-12 rounded-full border border-dashed border-teal-400/25" />
        <div className="pointer-events-none absolute inset-20 rounded-full border border-sky-400/20" />

        {/* Sweeping Conic Radar Beam */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-2 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(45,212,191,0.34) 0deg, rgba(56,189,248,0.08) 42deg, transparent 75deg, transparent 360deg)",
            }}
          />
        )}

        {/* Center Terminal Gate Core */}
        <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-sky-300/35 bg-[#0B1F3A]/95 text-center text-white shadow-inner">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0284C7] text-white">
            <BioGateIcon name="flight" size={16} />
          </span>
          <div className="mt-1 font-display text-[11px] font-black text-sky-200">
            {activeGate.flow}
          </div>
          <div className="text-[9.5px] font-bold text-teal-300">
            Risk {activeGate.score}
          </div>
        </div>

        {/* 6 Radial Contactless Sensor Nodes */}
        {SENSOR_MODALITIES.map((sensor, idx) => {
          const rad = (sensor.angleDeg * Math.PI) / 180;
          const leftPct = 50 + Math.cos(rad) * radiusPct;
          const topPct = 50 + Math.sin(rad) * radiusPct;
          const isSelected = idx === activeSensorIdx;

          return (
            <motion.button
              key={sensor.id}
              type="button"
              onMouseEnter={() => setActiveSensorIdx(idx)}
              onClick={() => {
                setActiveSensorIdx(idx);
                scrollToSection(sensor.targetSection);
              }}
              animate={{ scale: isSelected ? 1.15 : 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-bold text-white shadow-md transition-colors ${
                isSelected
                  ? "border-white bg-slate-900 shadow-[0_0_18px_rgba(56,189,248,0.55)]"
                  : "border-white/25 bg-[#0F2442]/95 hover:border-sky-300/60"
              }`}
              aria-label={`${sensor.label}: ${sensor.reading}`}
            >
              <span
                className="grid h-6 w-6 place-items-center rounded-full text-white"
                style={{ backgroundColor: sensor.color }}
              >
                <BioGateIcon name={sensor.icon} size={13} />
              </span>
              <span className="hidden sm:inline">{sensor.short}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Live Multi-Modal Sensor Fusion Feed Strip */}
      <div className="w-full max-w-[460px]">
        <AnimatePresence mode="wait">
          <motion.button
            key={activeSensor.id}
            type="button"
            onClick={() => scrollToSection(activeSensor.targetSection)}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="liquid-glass-card group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                style={{ backgroundColor: activeSensor.color }}
              >
                <BioGateIcon name={activeSensor.icon} size={18} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-display text-[13.5px] font-extrabold text-[#0F172A] dark:text-white">
                    {activeSensor.label}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white"
                    style={{ backgroundColor: activeSensor.color }}
                  >
                    {activeSensor.reading}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11.5px] text-[#475569] dark:text-slate-300">
                  {activeSensor.detail}
                </p>
              </div>
            </div>
            <span style={{ color: activeSensor.color }} className="shrink-0">
              <HoverArrow size={15} />
            </span>
          </motion.button>
        </AnimatePresence>
      </div>
    </div>
  );
}
