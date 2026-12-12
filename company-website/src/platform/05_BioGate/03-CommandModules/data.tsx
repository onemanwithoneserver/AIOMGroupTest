import type { BioGateIconKey } from "../shared";

export interface CommandModule {
  id: string;
  title: string;
  desc: string;
  detail: string;
  badge: string;
  icon: BioGateIconKey;
  accent: string;
}

export const commandModulesData = {
  eyebrow: "OPERATIONAL SUITE",
  titleStart: "One Intelligent Ecosystem. ",
  titleAccent: "Multiple Operational Capabilities.",
  subtitle:
    "Eight specialized command modules unify live gate sensing, AI triage, global health surveillance, terminal simulation, and cyber privacy governance.",
  modules: [
    {
      id: "live",
      title: "BioGate Live",
      desc: "Real-time passenger screening and bio-signal monitoring.",
      detail:
        "Continuous contactless telemetry across every active screening corridor with instant anomaly flags and seamless operator review.",
      badge: "Live Sensing",
      icon: "pulse",
      accent: "#1D4ED8",
    },
    {
      id: "multigate",
      title: "Multi-Gate Monitor",
      desc: "Centralized monitoring across airport screening gates.",
      detail:
        "Track queue throughput, lane health, screening latency, and escalated alerts simultaneously across all terminals and concourses.",
      badge: "Terminal Ops",
      icon: "dashboard",
      accent: "#0F766E",
    },
    {
      id: "biointel",
      title: "Bio Intelligence",
      desc: "Health-risk analytics and screening trend analysis.",
      detail:
        "Correlate anonymized screening signals over time to detect emerging clusters, peak arrival risks, and lane performance metrics.",
      badge: "Risk Analytics",
      icon: "insights",
      accent: "#1D4ED8",
    },
    {
      id: "globalintel",
      title: "Global Health Intelligence",
      desc: "Global disease alerts and travel-health intelligence.",
      detail:
        "Ingest WHO, CDC/ECDC, and national authority bulletins to dynamically adjust risk awareness for incoming flight corridors.",
      badge: "WHO · CDC/ECDC",
      icon: "globe",
      accent: "#0F766E",
    },
    {
      id: "aicmd",
      title: "AI Command Center",
      desc: "AI insights, predictive analysis and operational recommendations.",
      detail:
        "Synthesize multi-gate sensor streams and flight schedules into clear, prioritized actions for airport biosecurity teams.",
      badge: "Predictive AI",
      icon: "ai",
      accent: "#1D4ED8",
    },
    {
      id: "copilot",
      title: "BioGate Copilot",
      desc: "Conversational AI assistant for operational intelligence.",
      detail:
        "Ask natural-language questions about gate status, anomaly trends, staffing bottlenecks, or active global advisories.",
      badge: "AI Assistant",
      icon: "copilot",
      accent: "#0F766E",
    },
    {
      id: "twin",
      title: "Digital Twin",
      desc: "Virtual airport visualization and scenario simulation.",
      detail:
        "Model arrival surges, test lane re-routing, and inspect real-time health-risk overlays across a virtual terminal model.",
      badge: "Simulation",
      icon: "layers",
      accent: "#1D4ED8",
    },
    {
      id: "cyber",
      title: "Cyber & Privacy Command",
      desc: "Security monitoring, data protection and audit traceability.",
      detail:
        "Enforce end-to-end encryption, role-based access, privacy-preserving data retention, and tamper-evident compliance audit logs.",
      badge: "Zero-Trust",
      icon: "security",
      accent: "#0F766E",
    },
  ] as CommandModule[],
};
