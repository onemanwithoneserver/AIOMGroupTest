import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { BioGateIcon, type BioGateIconKey } from "../shared";

type ConsoleTabId = "live" | "gates" | "global" | "twin";

interface ConsoleTab {
  id: ConsoleTabId;
  label: string;
  badge: string;
  icon: BioGateIconKey;
}

const CONSOLE_TABS: ConsoleTab[] = [
  { id: "live", label: "BioGate Live", badge: "6 Sensors Active", icon: "sensors" },
  { id: "gates", label: "Multi-Gate", badge: "Terminal 1–3", icon: "dashboard" },
  { id: "global", label: "Global Intel", badge: "WHO · CDC/ECDC", icon: "globe" },
  { id: "twin", label: "Digital Twin", badge: "Copilot Ready", icon: "layers" },
];

const SENSOR_FEEDS = [
  { name: "Thermal Imaging", reading: "36.7°C avg", state: "Nominal" },
  { name: "RGB Optical", reading: "60 fps", state: "Active" },
  { name: "NIR / Hyperspectral", reading: "Perfusion OK", state: "Nominal" },
  { name: "mmWave Radar", reading: "16 bpm resp.", state: "Active" },
  { name: "Acoustic Array", reading: "0 cough flags", state: "Nominal" },
  { name: "Environmental", reading: "AQI 24 · Safe", state: "Optimal" },
];

const GATE_STATUS = [
  { gate: "Gate A04 · Intl Arrivals", flow: "42 pax/min", risk: "Low", score: "0.08" },
  { gate: "Gate B12 · Transit Hub", flow: "58 pax/min", risk: "Review (1)", score: "0.64" },
  { gate: "Gate C08 · Long-Haul", flow: "37 pax/min", risk: "Low", score: "0.11" },
];

const GLOBAL_ALERTS = [
  { source: "WHO Watch", corridor: "Inbound Corridor SE-14", level: "Advisory", action: "Enhanced NIR screening" },
  { source: "CDC / ECDC", corridor: "Seasonal Respiratory Alert", level: "Monitoring", action: "Acoustic threshold tuned" },
  { source: "Health Ministry", corridor: "HL7 / FHIR Sync Active", level: "Synced", action: "Real-time case relay" },
];

export default function BioGateHeroVisual() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CONSOLE_TABS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused]);

  const activeTab = CONSOLE_TABS[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="platform-dark-console relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-4 text-white shadow-[0_24px_64px_-20px_rgba(11,37,69,0.58)]"
    >
      {/* Auto-cycle progress accent */}
      {!reducedMotion && (
        <motion.div
          key={`${activeIdx}-${paused ? "p" : "r"}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: paused ? 0.35 : 1 }}
          transition={{ duration: paused ? 0.2 : 4.5, ease: "linear" }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-[linear-gradient(90deg,#38BDF8,#2DD4BF)]"
        />
      )}
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[11px] font-semibold text-slate-300">
            BIOGATE 2035 · AI Command Console
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#0F766E]/25 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5EEAD4]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
          {activeTab.badge}
        </span>
      </div>

      {/* Tab Bar */}
      <div className="mt-3 grid grid-cols-4 gap-1.5 rounded-xl bg-white/[0.04] p-1">
        {CONSOLE_TABS.map((tab, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition-colors ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="bioGateHeroVisualTab"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <BioGateIcon name={tab.icon} size={13} />
                <span className="truncate">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Panel Stage */}
      <div className="mt-3.5 min-h-[296px] rounded-xl border border-white/10 bg-[#0F1F38] p-4">
        <AnimatePresence mode="wait">
          {activeTab.id === "live" && (
            <motion.div
              key="live"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5EEAD4]">
                  CONTACTLESS MULTI-MODAL SENSOR FUSION
                </span>
                <span className="font-mono text-slate-400">Zero Physical Contact</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {SENSOR_FEEDS.map((sensor) => (
                  <div
                    key={sensor.name}
                    className="rounded-xl border border-white/10 bg-[#0B172A] px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-bold text-white">
                        {sensor.name}
                      </span>
                      <span className="rounded-full bg-[#0F766E] px-2 py-0.5 text-[9.5px] font-bold text-white">
                        {sensor.state}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#5EEAD4]">
                      {sensor.reading}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab.id === "gates" && (
            <motion.div
              key="gates"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5EEAD4]">
                  CENTRALIZED MULTI-GATE MONITOR
                </span>
                <span className="font-mono text-slate-400">Live Risk Scoring</span>
              </div>
              {GATE_STATUS.map((g) => (
                <div
                  key={g.gate}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B172A] px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-bold text-white">
                      {g.gate}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                      Throughput: {g.flow} · AI Risk: {g.score}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold text-white ${
                      g.risk === "Low" ? "bg-[#0F766E]" : "bg-[#D97706]"
                    }`}
                  >
                    {g.risk}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab.id === "global" && (
            <motion.div
              key="global"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5EEAD4]">
                  GLOBAL HEALTH INTELLIGENCE FEEDS
                </span>
                <span className="font-mono text-slate-400">Live Corridors</span>
              </div>
              {GLOBAL_ALERTS.map((alert) => (
                <div
                  key={alert.source}
                  className="rounded-xl border border-white/10 bg-[#0B172A] px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-bold text-white">
                      {alert.source} · {alert.corridor}
                    </span>
                    <span className="rounded-full bg-[#1D4ED8] px-2 py-0.5 text-[10px] font-bold text-white">
                      {alert.level}
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    Recommended protocol: <span className="text-[#5EEAD4]">{alert.action}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab.id === "twin" && (
            <motion.div
              key="twin"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5EEAD4]">
                  TERMINAL DIGITAL TWIN & SCENARIO SIMULATION
                </span>
                <span className="font-mono text-slate-400">Live Flow Overlay</span>
              </div>

              <svg
                viewBox="0 0 460 120"
                className="h-[118px] w-full rounded-xl border border-white/10 bg-[#0B172A]"
                role="img"
                aria-label="Airport terminal digital twin passenger flow simulation"
              >
                <defs>
                  <linearGradient id="bgTwinPath" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#2DD4BF" />
                  </linearGradient>
                </defs>
                {[30, 60, 90].map((y) => (
                  <line
                    key={y}
                    x1="12"
                    y1={y}
                    x2="448"
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 4"
                  />
                ))}
                <rect x="24" y="24" width="90" height="72" rx="8" fill="#1D4ED8" fillOpacity="0.18" stroke="#60A5FA" strokeOpacity="0.45" />
                <text x="69" y="57" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">ARRIVALS</text>
                <text x="69" y="72" textAnchor="middle" fill="#5EEAD4" fontSize="9" fontFamily="monospace">4 Gates</text>

                <path d="M 114 60 L 185 60" stroke="url(#bgTwinPath)" strokeWidth="2.5" strokeDasharray="5 4" />

                <rect x="185" y="20" width="110" height="80" rx="8" fill="#0F766E" fillOpacity="0.25" stroke="#5EEAD4" strokeOpacity="0.6" />
                <text x="240" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">BIOGATE ARRAY</text>
                <text x="240" y="70" textAnchor="middle" fill="#5EEAD4" fontSize="9" fontFamily="monospace">AI Risk Engine</text>

                <path d="M 295 45 L 350 45" stroke="#5EEAD4" strokeWidth="2" />
                <path d="M 295 78 L 350 78" stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 3" />

                <rect x="350" y="22" width="90" height="36" rx="6" fill="#0F766E" fillOpacity="0.3" stroke="#5EEAD4" strokeOpacity="0.5" />
                <text x="395" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">GREEN LANE</text>

                <rect x="350" y="64" width="90" height="36" rx="6" fill="#D97706" fillOpacity="0.25" stroke="#FBBF24" strokeOpacity="0.55" />
                <text x="395" y="86" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">CLINICAL CHECK</text>
              </svg>

              <div className="flex items-center gap-2.5 rounded-xl border border-[#5EEAD4]/25 bg-[#0B172A] px-3.5 py-2.5 text-[11.5px]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F766E] text-white">
                  <BioGateIcon name="copilot" size={15} />
                </span>
                <span className="text-slate-200">
                  <strong className="text-white">BioGate Copilot:</strong> Peak arrival wave in 22 min — open Lane B2 to maintain &lt;45s throughput.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span>Building Safer Airports. Enabling Smarter Health Security.</span>
        <span className="font-mono text-[#5EEAD4]">Edge-to-Cloud · Encrypted</span>
      </div>
    </div>
  );
}
