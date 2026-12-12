import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { Platform3DVariant } from "./Platform3DCore";

const LazyPlatform3DCore = lazy(() => import("./Platform3DCore"));

const SCENE_META: Record<
  Platform3DVariant,
  { title: string; subtitle: string; metrics: { label: string; value: string }[] }
> = {
  medisys: {
    title: "Connected Hospital Core · 3D Topology",
    subtitle: "Unified Patient EMR anchored across 10 synchronized clinical departments",
    metrics: [
      { label: "Core Modules", value: "10 Active" },
      { label: "Interoperability", value: "HL7 · FHIR · ABHA" },
      { label: "Sync Latency", value: "< 80 ms" },
    ],
  },
  clinicpro: {
    title: "Multi-Branch Clinic Lattice · 3D Topology",
    subtitle: "Central group administration linked to specialty GP, Dental & Wellness nodes",
    metrics: [
      { label: "Clinic Nodes", value: "Multi-Site" },
      { label: "AI Dictation", value: "Voice-to-EMR" },
      { label: "Tenant Security", value: "Role-Gated" },
    ],
  },
  nexdrift: {
    title: "Signed Golden-State Envelope · 3D Topology",
    subtitle: "Cryptographic baseline core continuously verified by 39 read-only collectors",
    metrics: [
      { label: "Collectors", value: "39 Read-Only" },
      { label: "Audit Ledger", value: "SHA-256 Valid" },
      { label: "Remediation", value: "Gated + Rollback" },
    ],
  },
  organnest: {
    title: "Farm-to-Home Direct Biosphere · 3D Topology",
    subtitle: "Zero-middleman agricultural arcs linking verified local farms to households",
    metrics: [
      { label: "Intermediaries", value: "Zero" },
      { label: "Price Control", value: "100% Farmer-Set" },
      { label: "Fulfillment", value: "Direct Harvest" },
    ],
  },
  biogate: {
    title: "Contactless Sensor Portal · 3D Topology",
    subtitle: "Multi-modal Thermal, NIR, mmWave & Acoustic screening corridor",
    metrics: [
      { label: "Modalities", value: "6 Contactless" },
      { label: "Health Feeds", value: "WHO · CDC/ECDC" },
      { label: "Architecture", value: "Edge-to-Cloud" },
    ],
  },
};

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function Fallback3DArtwork({ variant }: { variant: Platform3DVariant }) {
  const meta = SCENE_META[variant];
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-sky-400/30 bg-sky-500/10">
        <div className="h-20 w-20 rounded-full border border-teal-300/40 bg-teal-400/15" />
        <div className="absolute h-3.5 w-3.5 rounded-full bg-[#5EEAD4]" />
      </div>
      <div className="mt-4 font-display text-[14px] font-bold text-white">
        {meta.title}
      </div>
      <div className="mt-1 max-w-[320px] text-[11.5px] text-slate-300">
        {meta.subtitle}
      </div>
    </div>
  );
}

export default function Platform3DScene({
  variant,
  heightClass = "h-[310px]",
}: {
  variant: Platform3DVariant;
  heightClass?: string;
}) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const meta = SCENE_META[variant];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`platform-dark-console relative w-full overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(ellipse_at_center,#13294B_0%,#091326_72%)] ${heightClass}`}
    >
      {/* Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(94,234,212,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.12) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top HUD Overlay */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3 z-10 flex items-start justify-between gap-2">
        <div>
          <div className="font-display text-[13px] font-bold text-white">
            {meta.title}
          </div>
          <div className="text-[11px] text-slate-300">{meta.subtitle}</div>
        </div>
        <span className="shrink-0 rounded-full border border-[#5EEAD4]/35 bg-[#0F766E]/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#5EEAD4]">
          Interactive 3D
        </span>
      </div>

      {/* 3D WebGL Stage */}
      <div className="h-full w-full">
        {reducedMotion || !inView ? (
          <Fallback3DArtwork variant={variant} />
        ) : (
          <WebGLErrorBoundary fallback={<Fallback3DArtwork variant={variant} />}>
            <Suspense fallback={<Fallback3DArtwork variant={variant} />}>
              <LazyPlatform3DCore variant={variant} />
            </Suspense>
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="pointer-events-none absolute inset-x-3 bottom-2.5 z-10 grid grid-cols-3 gap-2">
        {meta.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-white/10 bg-[#0B172A]/80 px-2.5 py-1.5 backdrop-blur-md"
          >
            <div className="text-[9.5px] font-semibold tracking-[0.06em] text-slate-400 uppercase">
              {m.label}
            </div>
            <div className="font-mono text-[11.5px] font-bold text-[#5EEAD4]">
              {m.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
