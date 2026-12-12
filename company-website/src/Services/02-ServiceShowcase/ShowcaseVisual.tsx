import { motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SyncIcon from "@mui/icons-material/Sync";
import { TechBrandLogo } from "../../components/three/TechBrandLogos";
import { Icon3D } from "../../components/ui/Icon3D";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { ShowcaseServiceItem } from "./data";

interface ShowcaseVisualProps {
  service: ShowcaseServiceItem;
}

function SoftwareStage({ animate }: { animate: boolean }) {
  const satellites = [
    { label: "SAP ERP", sub: "ESB Sync", x: "left-4 top-5" },
    { label: "FHIR API", sub: "HL7 v4", x: "right-4 top-5" },
    { label: "Orders", sub: "gRPC", x: "left-4 bottom-20" },
    { label: "CI/CD", sub: "Gated", x: "right-4 bottom-20" },
  ];

  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-indigo-400/20 bg-[radial-gradient(120%_100%_at_50%_0%,#1E1B4B_0%,#090D1F_60%,#050814_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(30,27,75,0.7)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(129,140,248,0.45) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative flex flex-1 items-center justify-center py-6">
        <svg
          viewBox="0 0 360 210"
          className="h-[205px] w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="swLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          <path
            d="M 78 44 C 130 44, 138 104, 180 104"
            fill="none"
            stroke="url(#swLine)"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />
          <path
            d="M 282 44 C 230 44, 222 104, 180 104"
            fill="none"
            stroke="url(#swLine)"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />
          <path
            d="M 78 164 C 130 164, 138 104, 180 104"
            fill="none"
            stroke="url(#swLine)"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />
          <path
            d="M 282 164 C 230 164, 222 104, 180 104"
            fill="none"
            stroke="url(#swLine)"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />

          {animate && (
            <>
              <motion.circle
                r="3.5"
                fill="#A5B4FC"
                initial={{ cx: 78, cy: 44, opacity: 0 }}
                animate={{ cx: [78, 132, 180], cy: [44, 72, 104], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                r="3.5"
                fill="#38BDF8"
                initial={{ cx: 282, cy: 44, opacity: 0 }}
                animate={{ cx: [282, 228, 180], cy: [44, 72, 104], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                r="3.5"
                fill="#C4B5FD"
                initial={{ cx: 180, cy: 104, opacity: 0 }}
                animate={{ cx: [180, 132, 78], cy: [104, 138, 164], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                r="3.5"
                fill="#60A5FA"
                initial={{ cx: 180, cy: 104, opacity: 0 }}
                animate={{ cx: [180, 228, 282], cy: [104, 138, 164], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, delay: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </>
          )}
        </svg>

        <motion.div
          animate={animate ? { scale: [1, 1.04, 1] } : { scale: 1 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute flex flex-col items-center justify-center rounded-2xl border border-indigo-400/45 bg-[#12183A]/95 px-4 py-3 shadow-[0_0_36px_rgba(99,102,241,0.35)] backdrop-blur-md"
        >
          <Icon3D name="code" size={34} bgGradient="#4338CA" flat />
          <span className="mt-1.5 text-[11px] font-bold tracking-tight text-white">
            API Core
          </span>
          <span className="text-[9px] font-semibold text-indigo-300">
            REST · GraphQL
          </span>
        </motion.div>

        {satellites.map((node, idx) => (
          <motion.div
            key={node.label}
            animate={animate ? { y: [0, idx % 2 === 0 ? -4 : 4, 0] } : { y: 0 }}
            transition={{
              duration: 3.4,
              delay: idx * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute ${node.x} rounded-xl border border-white/12 bg-white/[0.06] px-3 py-1.5 backdrop-blur-md`}
          >
            <div className="text-[10.5px] font-bold text-white">{node.label}</div>
            <div className="text-[9px] text-indigo-200/80">{node.sub}</div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-[22px] font-extrabold leading-none text-white">
            99.9%
          </span>
          <div className="text-[10px] leading-tight text-slate-300">
            <div className="font-semibold text-indigo-200">Zero-Downtime</div>
            <div>Strangler-fig cutover</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
          <motion.span
            animate={animate ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-emerald-400"
          />
          <span>CI/CD Green</span>
        </div>
      </div>
    </div>
  );
}

function AiStage({ animate }: { animate: boolean }) {
  const waveHeights = [26, 48, 72, 92, 64, 86, 52, 78, 42, 66, 36];

  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-violet-400/25 bg-[radial-gradient(110%_95%_at_80%_0%,#3B0764_0%,#110B29_55%,#070815_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(91,33,182,0.68)]">
      <motion.div
        aria-hidden="true"
        animate={animate ? { opacity: [0.22, 0.42, 0.22], scale: [1, 1.12, 1] } : { opacity: 0.28 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-violet-500 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-[10.5px] font-bold text-violet-200">
          <motion.span
            animate={animate ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-fuchsia-400"
          />
          <span>Private Domain Copilot</span>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
          Zero Leakage
        </span>
      </div>

      <div className="relative z-10 my-4 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {["Clinical PDFs", "Policy Docs", "Edge Vision"].map((item, i) => (
            <motion.div
              key={item}
              animate={
                animate
                  ? { y: [0, -3, 0], borderColor: ["rgba(255,255,255,0.1)", "rgba(192,132,252,0.45)", "rgba(255,255,255,0.1)"] }
                  : { y: 0 }
              }
              transition={{ duration: 3, delay: i * 0.45, repeat: Infinity }}
              className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 text-center text-[10.5px] font-semibold text-slate-200 backdrop-blur-sm"
            >
              {item}
            </motion.div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-violet-400/35 bg-[#151034]/90 p-4 shadow-[0_14px_34px_-12px_rgba(124,58,237,0.5)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Icon3D name="agent" size={30} bgGradient="#7C3AED" flat />
              <div>
                <div className="text-[12px] font-bold text-white">
                  RAG Retrieval &amp; Inference
                </div>
                <div className="text-[10px] text-violet-200/80">
                  Evaluated on private enterprise corpus
                </div>
              </div>
            </div>
            <span className="rounded-md bg-violet-500/25 px-2 py-0.5 text-[10px] font-bold text-violet-200">
              98.4%
            </span>
          </div>

          <div className="mt-4 flex h-12 items-end justify-between gap-1.5">
            {waveHeights.map((h, idx) => (
              <motion.div
                key={idx}
                className="w-full rounded-full bg-[linear-gradient(180deg,#E879F9_0%,#7C3AED_100%)]"
                initial={{ height: `${h}%` }}
                animate={
                  animate
                    ? { height: [`${Math.max(22, h - 32)}%`, `${h}%`, `${Math.max(26, h - 20)}%`] }
                    : { height: `${h}%` }
                }
                transition={{
                  duration: 1.9,
                  delay: idx * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[23px] font-extrabold leading-none text-white">
            &lt;120ms
          </span>
          <span className="text-[10.5px] text-slate-300">Inference latency</span>
        </div>
        <span className="text-[10px] font-semibold text-violet-300">
          MLOps · Drift Checked
        </span>
      </div>
    </div>
  );
}

function CloudStage({ animate }: { animate: boolean }) {
  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-sky-400/25 bg-[radial-gradient(120%_100%_at_20%_0%,#0C4A6E_0%,#08192F_55%,#040B17_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(2,132,199,0.58)]">
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[10.5px] font-bold tracking-[0.12em] text-sky-300 uppercase">
          Sovereign Multi-Cloud Mesh
        </span>
        <div className="flex items-center gap-1.5">
          {(["azure", "aws", "gcp"] as const).map((cloud) => (
            <span
              key={cloud}
              className="grid h-6 w-6 place-items-center rounded-md border border-white/15 bg-white/95 p-1"
            >
              <TechBrandLogo id={cloud} className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-2">
        <motion.div
          animate={animate ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute h-[176px] w-[176px] rounded-full border border-dashed border-sky-400/35"
          aria-hidden="true"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_12px_#38BDF8]" />
        </motion.div>

        <motion.div
          animate={animate ? { rotate: -360 } : { rotate: 0 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute h-[126px] w-[126px] rounded-full border border-cyan-300/25"
          aria-hidden="true"
        >
          <span className="absolute right-0 bottom-4 h-2.5 w-2.5 rounded-full bg-teal-300 shadow-[0_0_10px_#2DD4BF]" />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center rounded-2xl border border-sky-300/35 bg-[#071D35]/90 px-4 py-3 shadow-[0_0_40px_rgba(56,189,248,0.28)] backdrop-blur-md">
          <TechBrandLogo id="kubernetes" className="h-7 w-7" />
          <span className="mt-1 text-[11px] font-bold text-white">K8s Mesh</span>
          <span className="text-[9px] text-sky-300">3 Regions Live</span>
        </div>

        <div className="absolute top-3 left-2 rounded-lg border border-white/12 bg-[#07182D]/90 px-2.5 py-1.5 backdrop-blur-sm">
          <div className="text-[9.5px] font-bold text-sky-200">MY-KL</div>
          <div className="text-[8.5px] text-slate-400">Primary · 12 pods</div>
        </div>
        <div className="absolute top-6 right-2 rounded-lg border border-white/12 bg-[#07182D]/90 px-2.5 py-1.5 backdrop-blur-sm">
          <div className="text-[9.5px] font-bold text-cyan-200">IN-HYD</div>
          <div className="text-[8.5px] text-slate-400">Active · 12 pods</div>
        </div>
        <div className="absolute right-5 bottom-2 rounded-lg border border-white/12 bg-[#07182D]/90 px-2.5 py-1.5 backdrop-blur-sm">
          <div className="text-[9.5px] font-bold text-teal-200">EU-SOV</div>
          <div className="text-[8.5px] text-slate-400">Failover Ready</div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between rounded-xl border border-sky-400/20 bg-white/[0.05] px-4 py-2.5">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[22px] font-extrabold leading-none text-white">
            24/7
          </span>
          <span className="text-[10.5px] text-slate-300">Managed SRE</span>
        </div>
        <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
          GitOps · Zero Downtime
        </span>
      </div>
    </div>
  );
}

function MobileStage({ animate }: { animate: boolean }) {
  return (
    <div className="group relative flex min-h-[348px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-orange-400/20 bg-[radial-gradient(110%_100%_at_50%_0%,#431407_0%,#170B08_55%,#09070B_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(194,65,12,0.55)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-3xl"
      />

      <motion.div
        animate={animate ? { y: [0, -5, 0] } : { y: 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-[212px] rounded-[30px] border-2 border-white/20 bg-[#0A0D18] p-3.5 shadow-[0_26px_54px_-12px_rgba(0,0,0,0.85)]"
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/20" aria-hidden="true" />

        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-white">Field &amp; Clinic</div>
            <div className="text-[9px] text-orange-300">Biometric Unlocked</div>
          </div>
          <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-[9px] font-bold text-orange-200">
            60fps
          </span>
        </div>

        <div className="mt-3 flex items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-500/10 py-3">
          <div className="relative grid h-12 w-12 place-items-center">
            <motion.span
              animate={animate ? { scale: [1, 1.32, 1], opacity: [0.65, 0, 0.65] } : { opacity: 0.35 }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-orange-400"
            />
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#C2410C] text-white shadow-md">
              <CheckIcon sx={{ fontSize: 18 }} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          {["Patient Vitals Synced", "NFC Badge Verified"].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[9.5px] text-slate-200"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        animate={animate ? { y: [0, 5, 0] } : { y: 0 }}
        transition={{ duration: 3.4, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 left-4 z-20 flex items-center gap-2 rounded-xl border border-white/15 bg-[#121629]/95 px-3 py-2 shadow-xl backdrop-blur-md"
      >
        <motion.span
          animate={animate ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="inline-flex text-orange-300"
        >
          <SyncIcon sx={{ fontSize: 16 }} aria-hidden="true" />
        </motion.span>
        <div>
          <div className="text-[10px] font-bold text-white">Offline-First</div>
          <div className="text-[8.5px] text-slate-300">Auto-syncs online</div>
        </div>
      </motion.div>

      <motion.div
        animate={animate ? { y: [0, -5, 0] } : { y: 0 }}
        transition={{ duration: 3.6, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-4 bottom-6 z-20 rounded-xl border border-orange-400/30 bg-[#121629]/95 px-3 py-2 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[9.5px] font-bold text-orange-200">BLE Sensor</span>
          <span className="text-[9px] font-semibold text-emerald-300">Live</span>
        </div>
        <svg viewBox="0 0 88 20" className="mt-1 h-4 w-20" aria-hidden="true">
          <motion.path
            d="M 0 11 L 18 11 L 26 3 L 34 18 L 42 7 L 50 11 L 88 11"
            fill="none"
            stroke="#FB923C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 1 }}
            animate={animate ? { pathLength: [0.25, 1, 0.25] } : { pathLength: 1 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>
    </div>
  );
}

function WebStage({ animate }: { animate: boolean }) {
  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-teal-400/25 bg-[radial-gradient(120%_100%_at_90%_0%,#115E59_0%,#062026_55%,#040D14_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(15,118,110,0.6)]">
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold text-teal-100">
          <span className="h-2 w-2 rounded-full bg-teal-300" />
          <span>portal.enterprise.app</span>
        </div>
        <span className="rounded-full bg-teal-400/20 px-2.5 py-0.5 text-[10px] font-bold text-teal-200">
          WCAG 2.2 AA
        </span>
      </div>

      <div className="relative z-10 my-3 rounded-2xl border border-white/12 bg-[#071923]/90 p-4 shadow-xl backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold text-white">
              Live WebSocket Throughput
            </div>
            <div className="text-[9.5px] text-teal-200/75">
              Multi-tenant · SSO &amp; RBAC enforced
            </div>
          </div>
          <span className="font-display text-[18px] font-extrabold text-teal-300">
            &lt;1.2s
          </span>
        </div>

        <svg viewBox="0 0 320 104" className="h-[104px] w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="webArea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 84 C 42 78, 62 42, 102 48 C 144 54, 166 20, 210 28 C 254 36, 276 12, 316 16 L 316 100 L 4 100 Z"
            fill="url(#webArea)"
          />
          <motion.path
            d="M 4 84 C 42 78, 62 42, 102 48 C 144 54, 166 20, 210 28 C 254 36, 276 12, 316 16"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 1 }}
            animate={animate ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
            transition={{ duration: 2.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
          <motion.circle
            r="4.5"
            fill="#5EEAD4"
            animate={
              animate
                ? { cx: [102, 210, 316], cy: [48, 28, 16] }
                : { cx: 316, cy: 16 }
            }
            transition={{ duration: 2.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2">
        {[
          { k: "LCP", v: "0.9s" },
          { k: "Access", v: "SSO · RBAC" },
          { k: "Audit", v: "100% Logged" },
        ].map((item) => (
          <div
            key={item.k}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
          >
            <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase">
              {item.k}
            </div>
            <div className="mt-0.5 text-[11.5px] font-bold text-white">
              {item.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UiUxStage({ animate }: { animate: boolean }) {
  const tokens = [
    { name: "Primary", hex: "#BE185D" },
    { name: "Ink", hex: "#0F172A" },
    { name: "Teal", hex: "#0F766E" },
    { name: "Amber", hex: "#F59E0B" },
  ];

  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-pink-400/25 bg-[radial-gradient(120%_100%_at_0%_0%,#500724_0%,#1A0C1D_55%,#0B0812_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(190,24,93,0.58)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(244,114,182,0.5) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative z-10 grid grid-cols-2 gap-3">
        <div className="relative rounded-xl border border-pink-400/45 bg-[#1C1024]/90 p-3.5">
          <span className="absolute -top-1 -left-1 h-2 w-2 bg-pink-400" aria-hidden="true" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-pink-400" aria-hidden="true" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-pink-400" aria-hidden="true" />
          <span className="absolute -right-1 -bottom-1 h-2 w-2 bg-pink-400" aria-hidden="true" />
          <span className="absolute -top-2.5 right-2 rounded bg-pink-500 px-1.5 py-0.5 text-[8px] font-bold text-white">
            40px / 1.1
          </span>

          <div className="font-display text-[36px] font-extrabold leading-none text-white">
            Aa
          </div>
          <div className="mt-2 text-[10px] font-semibold text-pink-200">
            Outfit · Plus Jakarta
          </div>
          <div className="mt-1 text-[9px] text-slate-400">
            Tokenized scale · WCAG AA
          </div>
        </div>

        <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300">
            <span>Color Tokens</span>
            <TechBrandLogo id="figma" className="h-4 w-4" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {tokens.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1"
              >
                <span
                  className="h-3 w-3 shrink-0 rounded-full border border-white/30"
                  style={{ backgroundColor: t.hex }}
                />
                <span className="truncate text-[9px] text-slate-200">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3 rounded-2xl border border-white/12 bg-[#160D1E]/90 p-4">
        <div className="mb-3 flex items-center justify-between text-[10px]">
          <span className="font-semibold text-slate-300">
            Interactive Component Specs
          </span>
          <span className="text-pink-300">Dev-ready handoff</span>
        </div>

        <div className="relative flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-[#BE185D] px-4 py-1.5 text-[11px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(190,24,93,0.75)]">
            Primary Action
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold text-white">
            Secondary
          </span>
          <span className="rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] text-slate-300">
            Ghost
          </span>

          <motion.div
            aria-hidden="true"
            animate={
              animate
                ? { x: [0, 88, 36, 0], y: [0, -18, 8, 0] }
                : { x: 42, y: -4 }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-4 left-16 z-20 flex items-center gap-1"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="#F472B6">
              <path d="M2 1L14 7.5L8.2 9L6 14.5L2 1Z" />
            </svg>
            <span className="rounded-full bg-pink-500 px-2 py-0.5 text-[8.5px] font-bold text-white shadow-md">
              UX Lead
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function SecurityStage({ animate }: { animate: boolean }) {
  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-red-400/25 bg-[radial-gradient(120%_100%_at_50%_0%,#450A0A_0%,#19090D_55%,#09060A_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(185,28,28,0.62)]">
      <div className="relative flex flex-1 items-center justify-center py-2">
        <div className="relative grid h-[176px] w-[176px] place-items-center">
          <span className="absolute inset-0 rounded-full border border-red-400/20" />
          <span className="absolute inset-5 rounded-full border border-red-400/25" />
          <span className="absolute inset-10 rounded-full border border-red-400/35" />

          {animate && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(248,113,113,0.42) 0deg, rgba(248,113,113,0) 68deg, transparent 360deg)",
              }}
              aria-hidden="true"
            />
          )}

          <div className="relative z-10 flex flex-col items-center rounded-2xl border border-red-400/45 bg-[#1B0A0F]/95 px-4 py-3 shadow-[0_0_32px_rgba(220,38,38,0.35)]">
            <LockOutlinedIcon sx={{ fontSize: 22, color: "#F87171" }} aria-hidden="true" />
            <span className="mt-1 font-display text-[15px] font-extrabold leading-none text-white">
              AES-256
            </span>
            <span className="mt-0.5 text-[8.5px] font-semibold text-red-200">
              TLS 1.3 · mTLS
            </span>
          </div>
        </div>

        <span className="absolute top-3 left-3 rounded-lg border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[9.5px] font-bold text-red-200">
          Zero-Trust SSO
        </span>
        <span className="absolute top-3 right-3 rounded-lg border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[9.5px] font-bold text-emerald-300">
          OWASP · 0 High
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2">
        {["ISO 27001", "HIPAA Ready", "GDPR · POPIA"].map((badge) => (
          <div
            key={badge}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-red-400/20 bg-white/[0.04] px-2 py-2 text-[10px] font-bold text-slate-100"
          >
            <CheckIcon sx={{ fontSize: 13, color: "#F87171" }} aria-hidden="true" />
            <span>{badge}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DataStage({ animate }: { animate: boolean }) {
  const tiers = [
    {
      name: "Bronze",
      label: "Raw Ingestion",
      detail: "Batch · Streaming · Retries",
      color: "#F59E0B",
    },
    {
      name: "Silver",
      label: "PII-Masked & Validated",
      detail: "ID: ████-██-4821 · Schema OK",
      color: "#94A3B8",
    },
    {
      name: "Gold",
      label: "BI & AI Semantic Layer",
      detail: "Single trusted source of truth",
      color: "#2DD4BF",
    },
  ];

  return (
    <div className="group relative flex min-h-[348px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-teal-400/25 bg-[radial-gradient(110%_100%_at_50%_0%,#0F3D4C_0%,#071B26_55%,#040B12_100%)] p-5 text-white shadow-[0_28px_64px_-24px_rgba(15,118,110,0.62)]">
      <div className="relative z-10 flex items-center justify-between text-[10px]">
        <span className="font-bold tracking-[0.12em] text-teal-300 uppercase">
          Medallion Lakehouse Flow
        </span>
        <span className="rounded-full border border-teal-400/25 bg-teal-500/15 px-2.5 py-0.5 font-semibold text-teal-200">
          Column Lineage
        </span>
      </div>

      <div className="relative z-10 my-3 space-y-2.5">
        {tiers.map((tier, idx) => (
          <div
            key={tier.name}
            className="relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-3 backdrop-blur-sm"
          >
            {animate && (
              <motion.span
                aria-hidden="true"
                initial={{ x: "-100%" }}
                animate={{ x: "260%" }}
                transition={{
                  duration: 3.2,
                  delay: idx * 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-25"
                style={{
                  background: `linear-gradient(90deg, transparent, ${tier.color}, transparent)`,
                }}
              />
            )}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="min-w-[54px] rounded-md px-2 py-0.5 text-center text-[10px] font-extrabold text-[#040B12]"
                  style={{ backgroundColor: tier.color }}
                >
                  {tier.name}
                </span>
                <div>
                  <div className="text-[11.5px] font-bold text-white">
                    {tier.label}
                  </div>
                  <div className="text-[9.5px] text-slate-300">
                    {tier.detail}
                  </div>
                </div>
              </div>
              <motion.span
                animate={animate ? { opacity: [0.35, 1, 0.35] } : { opacity: 1 }}
                transition={{ duration: 1.8, delay: idx * 0.4, repeat: Infinity }}
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: tier.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-[10.5px]">
        <span className="font-semibold text-white">Governed ELT</span>
        <span className="font-semibold text-teal-300">Validated before use</span>
      </div>
    </div>
  );
}

export default function ShowcaseVisual({ service }: ShowcaseVisualProps) {
  const reducedMotion = useReducedMotion();
  const animate = !reducedMotion;

  switch (service.id) {
    case "software":
      return <SoftwareStage animate={animate} />;
    case "ai":
      return <AiStage animate={animate} />;
    case "cloud":
      return <CloudStage animate={animate} />;
    case "mobile":
      return <MobileStage animate={animate} />;
    case "web":
      return <WebStage animate={animate} />;
    case "uiux":
      return <UiUxStage animate={animate} />;
    case "cybersecurity":
      return <SecurityStage animate={animate} />;
    case "data":
      return <DataStage animate={animate} />;
  }
}
