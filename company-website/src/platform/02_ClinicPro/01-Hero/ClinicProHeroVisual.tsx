import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { ClinicProIcon, type ClinicProIconKey } from "../shared";

interface StackCardDef {
  id: string;
  branchTag: string;
  title: string;
  specialty: string;
  icon: ClinicProIconKey;
  color: string;
  metric: string;
  voiceTranscript: string;
  highlights: string[];
  targetSection: string;
}

const CLINIC_STACK: StackCardDef[] = [
  {
    id: "gp",
    branchTag: "KL Central Hub",
    title: "GP Consultation & Queue",
    specialty: "General Practice · Walk-in & Appt",
    icon: "doctor",
    color: "#0F766E",
    metric: "142 Visits Today",
    voiceTranscript:
      "Voice draft: “Mild URI, vitals afebrile · 5-day Rx drafted for doctor sign-off.”",
    highlights: ["1-click MC & referrals", "Integrated dispensary sync", "Auto billing"],
    targetSection: "clinicpro-types",
  },
  {
    id: "dental",
    branchTag: "Bangsar Dental",
    title: "Visual Tooth Odontogram",
    specialty: "Dental · Procedures & Lab",
    icon: "dental",
    color: "#1D4ED8",
    metric: "48 Plans Active",
    voiceTranscript:
      "Voice draft: “Tooth #14 ceramic crown stage 2 · Lab dispatch confirmed.”",
    highlights: ["Interactive odontogram", "Multi-visit payment split", "Lab order tracking"],
    targetSection: "clinicpro-types",
  },
  {
    id: "ai-voice",
    branchTag: "AI Copilot Active",
    title: "AI Voice-to-EMR Notes",
    specialty: "3.2x Faster Documentation",
    icon: "mic",
    color: "#7C3AED",
    metric: "Doctor-Approved",
    voiceTranscript:
      "Speaking live: “Patient follow-up BP 118/76, continue maintenance plan.”",
    highlights: ["Real-time clinical dictation", "Multilingual structuring", "Zero auto-commit risk"],
    targetSection: "clinicpro-ai",
  },
  {
    id: "wellness",
    branchTag: "Subang Wellness",
    title: "Multi-Branch Package Hub",
    specialty: "Wellness & Group Oversight",
    icon: "branch",
    color: "#16A34A",
    metric: "12 Branches Synced",
    voiceTranscript:
      "Ops query: “Subang branch package adherence at 92% · 14 renewals due.”",
    highlights: ["Session credit tracking", "HQ consolidated P&L", "PDPA role gating"],
    targetSection: "clinicpro-multibranch",
  },
];

const WAVE_HEIGHTS = [10, 22, 16, 28, 12, 24, 30, 18, 26, 14, 22, 11, 19, 13];

export default function ClinicProHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CLINIC_STACK.length);
    }, 3900);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <div
      className="relative mx-auto flex w-full max-w-[540px] flex-col items-center select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Branch / Specialty Selector Fan Controls */}
      <div className="mb-5 flex flex-wrap justify-center gap-1.5">
        {CLINIC_STACK.map((card, idx) => {
          const isFront = idx === activeIdx;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-bold transition-all ${
                isFront
                  ? "border-transparent text-white shadow-md"
                  : "border-[#CBD5E1]/80 bg-white/90 text-[#334155] hover:border-[#0F766E]/50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
              }`}
              style={isFront ? { backgroundColor: card.color } : undefined}
            >
              <span
                className="grid h-4 w-4 place-items-center rounded-full text-white"
                style={{
                  backgroundColor: isFront ? "rgba(255,255,255,0.22)" : card.color,
                }}
              >
                <ClinicProIcon name={card.icon} size={11} />
              </span>
              <span>{card.branchTag}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Layered Fanned Card Stack */}
      <div
        className={`relative w-full max-w-[460px] ${compact ? "h-[310px]" : "h-[335px]"}`}
        style={{ perspective: 1100 }}
      >
        {CLINIC_STACK.map((card, idx) => {
          const offset = (idx - activeIdx + CLINIC_STACK.length) % CLINIC_STACK.length;
          const isFront = offset === 0;
          const translateY = offset * 14;
          const translateX = offset === 0 ? 0 : offset % 2 === 1 ? 14 : -12;
          const rotateZ = offset === 0 ? 0 : offset % 2 === 1 ? 2.4 : -2.2;
          const scale = 1 - offset * 0.048;
          const zIndex = CLINIC_STACK.length - offset;
          const opacity = offset > 2 ? 0.45 : 1 - offset * 0.14;

          return (
            <motion.div
              key={card.id}
              animate={{
                y: translateY,
                x: translateX,
                rotate: rotateZ,
                scale,
                opacity,
                zIndex,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={() => {
                if (!isFront) {
                  setActiveIdx(idx);
                } else {
                  scrollToSection(card.targetSection);
                }
              }}
              style={{
                transformOrigin: "center bottom",
                boxShadow: isFront
                  ? "0 28px 60px -20px rgba(15,23,42,0.28)"
                  : "0 14px 32px -18px rgba(15,23,42,0.18)",
              }}
              className={`absolute inset-x-0 top-0 cursor-pointer rounded-[24px] border bg-white/95 p-5 backdrop-blur-xl transition-colors dark:bg-slate-900/95 ${
                isFront
                  ? "border-[#CBD5E1] dark:border-slate-700"
                  : "border-[#E2E8F0]/90 dark:border-slate-800"
              }`}
            >
              {/* Card Top Identity Row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-sm"
                    style={{ backgroundColor: card.color }}
                  >
                    <ClinicProIcon name={card.icon} size={22} />
                  </span>
                  <div>
                    <div className="font-display text-[16px] font-extrabold text-[#0F172A] dark:text-white">
                      {card.title}
                    </div>
                    <div className="text-[12px] font-medium text-[#64748B] dark:text-slate-400">
                      {card.specialty}
                    </div>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold text-white"
                  style={{ backgroundColor: card.color }}
                >
                  {card.metric}
                </span>
              </div>

              {/* Live Animated Voice-to-Text Equalizer Strip */}
              <div className="mt-4 rounded-2xl border border-[#E2ECF8] bg-[#F8FBFF] p-3.5 dark:border-slate-800 dark:bg-slate-800/70">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: card.color }}
                    />
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569] dark:text-slate-300">
                      AI Voice Stream
                    </span>
                  </div>

                  {/* Dancing Audio Wave Bars */}
                  <div
                    className="flex h-6 items-center gap-1"
                    aria-hidden="true"
                  >
                    {WAVE_HEIGHTS.map((h, wIdx) => (
                      <motion.span
                        key={wIdx}
                        animate={
                          reducedMotion || !isFront
                            ? { height: 6 }
                            : { height: [5, h, 8, h * 0.65, 5] }
                        }
                        transition={{
                          duration: 1.15 + (wIdx % 4) * 0.18,
                          repeat: Infinity,
                          delay: wIdx * 0.07,
                          ease: "easeInOut",
                        }}
                        className="w-1 rounded-full"
                        style={{ backgroundColor: card.color }}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-[12.5px] font-medium leading-snug text-[#0F172A] dark:text-slate-100">
                  {card.voiceTranscript}
                </p>
              </div>

              {/* Capability Pills + Inspect Cue */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {card.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#334155] dark:bg-slate-800 dark:text-slate-300"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
                <span
                  className="inline-flex items-center gap-1 text-[11.5px] font-bold"
                  style={{ color: card.color }}
                >
                  <span>Inspect</span>
                  <HoverArrow size={14} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
