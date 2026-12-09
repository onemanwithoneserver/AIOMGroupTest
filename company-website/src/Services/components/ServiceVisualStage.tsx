import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SyncOutlinedIcon from "@mui/icons-material/SyncOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import CloudDoneOutlinedIcon from "@mui/icons-material/CloudDoneOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { Icon3D } from "../../components/ui/Icon3D";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { ServiceDetailItem } from "../serviceCatalog";

interface ServiceVisualStageProps {
  service: ServiceDetailItem;
}

function SoftwareVisual({
  service,
  reducedMotion,
}: {
  service: ServiceDetailItem;
  reducedMotion: boolean;
}) {
  const nodes = [
    { name: "Auth & IAM", status: "Active", latency: "14ms" },
    { name: "Core ERP API", status: "Active", latency: "22ms" },
    { name: "FHIR Gateway", status: "Active", latency: "19ms" },
  ];

  return (
    <div className="relative overflow-hidden rounded-tl-[48px] rounded-tr-[14px] rounded-br-[48px] rounded-bl-[14px] border border-[#CBD5E1]/75 bg-[#09152A] p-6 text-white shadow-[0_26px_54px_-18px_rgba(9,21,42,0.45)] dark:border-slate-700/80 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(129,140,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(129,140,248,0.22) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full opacity-35 blur-3xl"
        style={{ backgroundColor: service.color }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-indigo-200">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          {service.stageBadge}
        </span>
        <span className="font-mono text-[11px] font-semibold text-emerald-300">
          CI/CD · v4.2
        </span>
      </div>

      <div className="relative z-10 mt-6 rounded-2xl border border-indigo-400/30 bg-slate-900/80 p-4 backdrop-blur-xs">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <Icon3D name={service.icon} size={34} bgGradient={service.color} flat />
            <div>
              <div className="text-[12.5px] font-bold text-white">
                Enterprise API Gateway
              </div>
              <div className="font-mono text-[10.5px] text-slate-400">
                REST · GraphQL · Event Mesh
              </div>
            </div>
          </div>
          <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10.5px] font-bold text-emerald-300">
            200 OK
          </span>
        </div>

        <div className="relative my-3 flex justify-center">
          <div className="h-6 w-px bg-indigo-400/50" />
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 20, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 h-2 w-2 rounded-full bg-indigo-300 shadow-[0_0_10px_#818CF8]"
            />
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {nodes.map((node) => (
            <div
              key={node.name}
              className="rounded-xl border border-white/12 bg-white/[0.04] p-2.5 text-center"
            >
              <div className="text-[11px] font-bold text-white">{node.name}</div>
              <div className="mt-1 font-mono text-[10px] text-indigo-300">
                {node.latency}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-indigo-950/60 px-3 py-2 text-[11px]">
          <span className="font-semibold text-indigo-200">
            Zero-Downtime Strangler Migration
          </span>
          <span className="font-mono text-emerald-300">Synced</span>
        </div>
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 backdrop-blur-sm">
        <div>
          <div className="font-display text-[22px] font-extrabold leading-none text-white">
            {service.stageMetricValue}
          </div>
          <div className="mt-1 text-[11px] font-medium text-slate-300">
            {service.stageMetricLabel}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] font-bold text-indigo-300">
            Clean Architecture
          </div>
          <div className="text-[11px] text-slate-400">
            Automated CI &amp; Test Suites
          </div>
        </div>
      </div>
    </div>
  );
}

function AiVisual({
  service,
  reducedMotion,
}: {
  service: ServiceDetailItem;
  reducedMotion: boolean;
}) {
  const inputs = ["Clinical Notes", "Enterprise Docs", "Live Telemetry"];

  return (
    <div className="relative overflow-hidden rounded-[44px] border border-teal-500/25 bg-[linear-gradient(150deg,#061B22_0%,#092730_55%,#0B1D36_100%)] p-6 text-white shadow-[0_26px_54px_-18px_rgba(6,27,34,0.48)] sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-teal-400/20 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-teal-200">
          <AutoAwesomeOutlinedIcon sx={{ fontSize: 13 }} aria-hidden="true" />
          {service.stageBadge}
        </span>
        <span className="font-mono text-[11px] font-semibold text-teal-300">
          Tenant Isolated
        </span>
      </div>

      <div className="relative z-10 mt-6 grid grid-cols-3 gap-2">
        {inputs.map((src) => (
          <div
            key={src}
            className="rounded-2xl border border-white/12 bg-white/[0.05] px-2.5 py-2.5 text-center text-[11px] font-semibold text-slate-200"
          >
            {src}
          </div>
        ))}
      </div>

      <div className="relative z-10 my-4 flex flex-col items-center">
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { boxShadow: ["0 0 0 0 rgba(45,212,191,0.22)", "0 0 0 14px rgba(45,212,191,0)", "0 0 0 0 rgba(45,212,191,0.22)"] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3 rounded-full border border-teal-300/40 bg-teal-950/85 px-5 py-3 shadow-lg"
        >
          <Icon3D name={service.icon} size={36} bgGradient={service.color} flat />
          <div className="text-left">
            <div className="text-[13px] font-bold text-white">
              Domain RAG &amp; Vision Core
            </div>
            <div className="font-mono text-[10.5px] text-teal-300">
              Vector Retrieval · Guardrails
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 rounded-2xl border border-teal-400/25 bg-slate-950/65 p-3.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-teal-200">Verified Copilot Output</span>
          <span className="rounded-full bg-teal-400/15 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-300">
            Citations Attached
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-2 w-11/12 rounded-full bg-white/15" />
          <div className="h-2 w-8/12 rounded-full bg-teal-400/35" />
        </div>
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3">
        <div>
          <div className="font-display text-[22px] font-extrabold leading-none text-teal-300">
            {service.stageMetricValue}
          </div>
          <div className="mt-1 text-[11px] font-medium text-slate-300">
            {service.stageMetricLabel}
          </div>
        </div>
        <span className="rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-[11px] font-bold text-teal-200">
          Zero Data Leakage
        </span>
      </div>
    </div>
  );
}

function CloudVisual({
  service,
  reducedMotion,
}: {
  service: ServiceDetailItem;
  reducedMotion: boolean;
}) {
  const regions = [
    { code: "MY · KL", role: "Primary Sovereign", load: "38%" },
    { code: "IN · HYD", role: "Active-Active", load: "42%" },
    { code: "LK · KDY", role: "Edge Failover", load: "24%" },
  ];

  return (
    <div className="relative overflow-hidden rounded-t-[150px] rounded-b-[20px] border border-sky-400/30 bg-[linear-gradient(180deg,#08203E_0%,#0B1930_65%,#071326_100%)] px-6 pt-10 pb-6 text-white shadow-[0_26px_54px_-18px_rgba(8,32,62,0.48)] sm:px-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-sky-400/22 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-sky-300/35 bg-sky-400/12 shadow-lg">
          <Icon3D name={service.icon} size={42} bgGradient={service.color} flat />
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-2xl border border-sky-300/50"
            />
          )}
        </div>
        <span className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-sky-300">
          {service.stageBadge}
        </span>
        <div className="mt-1 font-display text-[17px] font-bold text-white">
          Multi-Region Kubernetes Mesh
        </div>
      </div>

      <div className="relative z-10 mt-6 space-y-2.5">
        {regions.map((region) => (
          <div
            key={region.code}
            className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <CloudDoneOutlinedIcon
                sx={{ fontSize: 17, color: "#38BDF8" }}
                aria-hidden="true"
              />
              <div>
                <div className="font-mono text-[12px] font-bold text-white">
                  {region.code}
                </div>
                <div className="text-[10.5px] text-slate-400">{region.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-sky-400"
                  style={{ width: region.load }}
                />
              </div>
              <span className="font-mono text-[10.5px] font-semibold text-emerald-300">
                Healthy
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-between rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-3">
        <div>
          <div className="font-display text-[22px] font-extrabold leading-none text-white">
            {service.stageMetricValue}
          </div>
          <div className="mt-1 text-[11px] font-medium text-sky-100">
            {service.stageMetricLabel}
          </div>
        </div>
        <span className="font-mono text-[11px] font-bold text-sky-300">
          Terraform · GitOps
        </span>
      </div>
    </div>
  );
}

function MobileVisual({ service }: { service: ServiceDetailItem }) {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-tl-[24px] rounded-tr-[88px] rounded-br-[24px] rounded-bl-[88px] border border-orange-200/80 bg-[linear-gradient(145deg,#FFF7ED_0%,#EEF4FF_55%,#E6F7F5_100%)] px-6 py-7 shadow-[0_24px_50px_-18px_rgba(15,23,42,0.16)] dark:border-slate-700/80 dark:bg-[linear-gradient(145deg,#1C1510_0%,#0F1A2E_60%,#0A1E24_100%)]">
      <div className="relative z-10 w-[238px] rounded-[34px] border-[5px] border-[#0F172A] bg-[#0B162C] p-3.5 text-white shadow-[0_24px_46px_-12px_rgba(15,23,42,0.48)] dark:border-slate-700">
        <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-slate-700" />

        <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2">
          <div className="flex items-center gap-2">
            <Icon3D name={service.icon} size={26} bgGradient={service.color} flat />
            <div>
              <div className="text-[11px] font-bold text-white">
                AIOM Field App
              </div>
              <div className="text-[9.5px] text-orange-300">iOS &amp; Android</div>
            </div>
          </div>
          <LockOutlinedIcon
            sx={{ fontSize: 14, color: "#5EEAD4" }}
            aria-hidden="true"
          />
        </div>

        <div className="mt-3 space-y-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-semibold text-slate-200">Offline Sync</span>
              <span className="inline-flex items-center gap-1 font-mono text-emerald-300">
                <SyncOutlinedIcon sx={{ fontSize: 12 }} aria-hidden="true" />
                Ready
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-[linear-gradient(90deg,#EA580C,#FB923C)]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
              <div className="text-[9.5px] text-slate-400">Biometrics</div>
              <div className="mt-0.5 text-[11px] font-bold text-white">
                FaceID / Touch
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
              <div className="text-[9.5px] text-slate-400">IoT Bridge</div>
              <div className="mt-0.5 text-[11px] font-bold text-teal-300">
                BLE · NFC
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-[linear-gradient(90deg,#EA580C,#F97316)] px-3 py-2">
          <span className="font-display text-[15px] font-extrabold text-white">
            {service.stageMetricValue}
          </span>
          <span className="text-[10px] font-bold text-orange-50">
            {service.stageMetricLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

function WebVisual({ service }: { service: ServiceDetailItem }) {
  const bars = [44, 62, 54, 78, 68, 92, 84];

  return (
    <div className="relative overflow-hidden rounded-tl-[16px] rounded-tr-[52px] rounded-bl-[52px] rounded-br-[16px] border border-[#CBD5E1]/85 bg-white p-5 shadow-[0_26px_54px_-18px_rgba(15,23,42,0.16)] dark:border-slate-700/80 dark:bg-slate-900 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#E1E9F5] pb-3 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 rounded-md bg-[#F7FAFE] px-2.5 py-0.5 font-mono text-[10.5px] text-[#475569] dark:bg-slate-800 dark:text-slate-300">
            portal.aiomgroup.com
          </span>
        </div>
        <span className="text-[10.5px] font-bold text-[#1D4ED8] dark:text-sky-400">
          {service.stageBadge}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3 dark:border-slate-800 dark:bg-slate-800/70">
          <div className="text-[10px] font-semibold text-[#64748B] dark:text-slate-400">
            TTI Speed
          </div>
          <div className="mt-1 font-display text-[17px] font-extrabold text-[#1D4ED8] dark:text-sky-400">
            {service.stageMetricValue}
          </div>
        </div>
        <div className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3 dark:border-slate-800 dark:bg-slate-800/70">
          <div className="text-[10px] font-semibold text-[#64748B] dark:text-slate-400">
            Auth Model
          </div>
          <div className="mt-1 font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
            SSO · RBAC
          </div>
        </div>
        <div className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3 dark:border-slate-800 dark:bg-slate-800/70">
          <div className="text-[10px] font-semibold text-[#64748B] dark:text-slate-400">
            Tenancy
          </div>
          <div className="mt-1 font-display text-[15px] font-extrabold text-[#0F766E] dark:text-teal-300">
            Multi-Org
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#E1E9F5] bg-[#0B1930] p-4 text-white dark:border-slate-700">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-slate-200">
            Real-Time Operational Telemetry
          </span>
          <span className="font-mono text-sky-300">WebSocket Live</span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-2">
          {bars.map((height, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-md bg-[linear-gradient(180deg,#60A5FA_0%,#1D4ED8_100%)]"
              style={{ height: `${height}%`, opacity: 0.65 + idx * 0.05 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function UiUxVisual({ service }: { service: ServiceDetailItem }) {
  const swatches = [
    { hex: "#1D4ED8", name: "Primary" },
    { hex: "#0F766E", name: "Teal" },
    { hex: "#0F172A", name: "Ink" },
    { hex: "#DB2777", name: "Accent" },
  ];

  return (
    <div className="relative overflow-hidden rounded-tl-[28px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[84px] border border-[#CBD5E1]/80 bg-[linear-gradient(145deg,#FFFFFF_0%,#F7FAFE_65%,#FDF2F8_100%)] p-6 shadow-[0_24px_50px_-18px_rgba(15,23,42,0.14)] dark:border-slate-700/80 dark:bg-[linear-gradient(145deg,#0F172A_0%,#131C33_70%,#251123_100%)] sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#DB2777] dark:text-pink-300">
          {service.stageBadge}
        </span>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
          {service.stageMetricValue}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_1.15fr] gap-3.5">
        <div className="rounded-2xl border border-[#E1E9F5] bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="font-display text-[40px] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A] dark:text-white">
            Aa
          </div>
          <div className="mt-2 text-[11.5px] font-bold text-[#1D4ED8] dark:text-sky-400">
            Outfit Display
          </div>
          <div className="text-[10.5px] text-[#64748B] dark:text-slate-400">
            4px · 8px · 16px Grid
          </div>
        </div>

        <div className="rounded-2xl border border-[#E1E9F5] bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#64748B] dark:text-slate-400">
            Design Tokens
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {swatches.map((s) => (
              <div key={s.hex} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 shrink-0 rounded-md shadow-2xs"
                  style={{ backgroundColor: s.hex }}
                />
                <span className="text-[10.5px] font-semibold text-[#334155] dark:text-slate-200">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3.5 rounded-2xl border border-[#E1E9F5] bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#0F172A] dark:text-white">
          <span>Interactive Component States</span>
          <span className="text-[#0F766E] dark:text-teal-300">Figma → Code</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#1D4ED8] px-3.5 py-1.5 text-[11px] font-semibold text-white">
            Primary Action
          </span>
          <span className="rounded-full border border-[#CBD5E1] px-3.5 py-1.5 text-[11px] font-semibold text-[#0F172A] dark:border-slate-600 dark:text-slate-200">
            Secondary
          </span>
          <span className="rounded-full bg-[#EEF3FD] px-3 py-1.5 text-[11px] font-semibold text-[#1D4ED8] dark:bg-sky-500/15 dark:text-sky-300">
            Focus Ring
          </span>
        </div>
      </div>
    </div>
  );
}

function SecurityVisual({ service }: { service: ServiceDetailItem }) {
  const controls = [
    { label: "Transport Layer", value: "TLS 1.3 + mTLS" },
    { label: "Vault Encryption", value: "AES-256 KMS" },
    { label: "Compliance Alignment", value: "ISO · HIPAA · PDPA" },
  ];

  return (
    <div
      className="relative p-[2px] shadow-[0_26px_54px_-18px_rgba(136,19,55,0.34)]"
      style={{
        clipPath:
          "polygon(28px 0, calc(100% - 28px) 0, 100% 28px, 100% calc(100% - 28px), calc(100% - 28px) 100%, 28px 100%, 0 calc(100% - 28px), 0 28px)",
        background: "linear-gradient(145deg, #FB7185 0%, #1D4ED8 55%, #0F766E 100%)",
      }}
    >
      <div
        className="relative bg-[#0B1224] p-6 text-white sm:p-7"
        style={{
          clipPath:
            "polygon(27px 0, calc(100% - 27px) 0, 100% 27px, 100% calc(100% - 27px), calc(100% - 27px) 100%, 27px 100%, 0 calc(100% - 27px), 0 27px)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-rose-300">
            <VerifiedUserOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            {service.stageBadge}
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-emerald-300">
            Verified
          </span>
        </div>

        <div className="my-5 flex items-center gap-4 rounded-2xl border border-rose-400/25 bg-rose-500/[0.08] p-4">
          <Icon3D name={service.icon} size={46} bgGradient={service.color} flat />
          <div>
            <div className="font-display text-[22px] font-extrabold leading-none text-white">
              {service.stageMetricValue}
            </div>
            <div className="mt-1 text-[11.5px] font-semibold text-rose-200">
              {service.stageMetricLabel}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {controls.map((ctrl) => (
            <div
              key={ctrl.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[12px]"
            >
              <span className="text-slate-300">{ctrl.label}</span>
              <span className="font-mono font-bold text-white">{ctrl.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DataVisual({ service }: { service: ServiceDetailItem }) {
  const tiers = [
    {
      stage: "BRONZE",
      title: "Raw Ingestion Streams",
      detail: "ERP · EMR · Kafka · CDC",
      color: "#F59E0B",
    },
    {
      stage: "SILVER",
      title: "Validated & PII-Masked",
      detail: "Schema checks · Deduplicated",
      color: "#38BDF8",
    },
    {
      stage: "GOLD",
      title: "Governed BI & AI Features",
      detail: "InsightHealth · Executive KPIs",
      color: "#A78BFA",
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-tl-[72px] rounded-tr-[18px] rounded-br-[72px] rounded-bl-[18px] border border-violet-400/30 bg-[linear-gradient(155deg,#120E2C_0%,#0B1934_62%,#081F2D_100%)] p-6 text-white shadow-[0_26px_54px_-18px_rgba(18,14,44,0.48)] sm:p-7">
      <div className="flex items-center justify-between gap-2 pl-4">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-violet-300">
          <StorageOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
          {service.stageBadge}
        </span>
        <span className="font-mono text-[11px] font-bold text-emerald-300">
          {service.stageMetricValue}
        </span>
      </div>

      <div className="mt-5 space-y-2.5">
        {tiers.map((tier, idx) => (
          <div
            key={tier.stage}
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg font-mono text-[11px] font-black text-slate-950"
                style={{ backgroundColor: tier.color }}
              >
                0{idx + 1}
              </span>
              <div>
                <div className="text-[12.5px] font-bold text-white">
                  {tier.title}
                </div>
                <div className="text-[11px] text-slate-400">{tier.detail}</div>
              </div>
            </div>
            <span
              className="font-mono text-[10px] font-extrabold tracking-[0.1em]"
              style={{ color: tier.color }}
            >
              {tier.stage}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-2.5 text-[11.5px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-violet-200">
          <CheckCircleOutlineIcon sx={{ fontSize: 15 }} aria-hidden="true" />
          {service.stageMetricLabel}
        </span>
        <span className="font-mono font-bold text-white">PII Masked</span>
      </div>
    </div>
  );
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
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const glow = useMotionTemplate`radial-gradient(300px circle at ${spotX}% ${spotY}%, ${service.color}22, transparent 70%)`;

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

  function renderDomainVisual() {
    switch (service.id) {
      case "software":
        return <SoftwareVisual service={service} reducedMotion={reducedMotion} />;
      case "ai":
        return <AiVisual service={service} reducedMotion={reducedMotion} />;
      case "cloud":
        return <CloudVisual service={service} reducedMotion={reducedMotion} />;
      case "mobile":
        return <MobileVisual service={service} />;
      case "web":
        return <WebVisual service={service} />;
      case "uiux":
        return <UiUxVisual service={service} />;
      case "cybersecurity":
        return <SecurityVisual service={service} />;
      case "data":
        return <DataVisual service={service} />;
    }
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className="relative select-none"
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: glow }}
          className="pointer-events-none absolute -inset-4 rounded-3xl"
        />
      )}
      <motion.div
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10"
      >
        {renderDomainVisual()}
      </motion.div>
    </div>
  );
}
