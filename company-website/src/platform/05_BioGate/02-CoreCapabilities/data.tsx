import type { BioGateIconKey } from "../shared";

export interface CoreCapability {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  icon: BioGateIconKey;
  accent: string;
}

export interface SensorModality {
  name: string;
  signal: string;
  icon: BioGateIconKey;
  accent: string;
}

export const coreCapabilitiesData = {
  eyebrow: "CORE CAPABILITIES",
  titleStart: "A New Generation of ",
  titleAccent: "Intelligent Health Screening",
  subtitle:
    "Traditional airport health screening faces challenges in scalability, processing time, and real-time risk identification. BIOGATE solves this with continuous contactless screening and airport-wide intelligence.",
  capabilities: [
    {
      num: "01",
      title: "Contactless Multi-Modal Screening",
      desc: "Integrates thermal imaging, RGB cameras, NIR/hyperspectral imaging, mmWave radar, acoustic sensors, and environmental monitoring without physical contact.",
      tags: ["Thermal", "NIR / Hyperspectral", "mmWave Radar", "Acoustic"],
      icon: "sensors",
      accent: "#1D4ED8",
    },
    {
      num: "02",
      title: "AI-Powered Risk Detection",
      desc: "Advanced AI and machine learning models analyze multi-modal screening signals, identify anomalies, generate risk scores, and recommend cases for secondary assessment.",
      tags: ["Anomaly Detection", "Risk Scoring", "Triage Support"],
      icon: "ai",
      accent: "#0F766E",
    },
    {
      num: "03",
      title: "Real-Time Airport Operations",
      desc: "A centralized command center delivers live visibility into passenger screening, airport gates, queues, alerts, incidents, and terminal performance.",
      tags: ["Live Gates", "Queue Visibility", "Incident Alerts"],
      icon: "dashboard",
      accent: "#1D4ED8",
    },
    {
      num: "04",
      title: "Global Health Intelligence",
      desc: "Integrates global feeds from WHO, CDC/ECDC, government health authorities, and travel systems to track emerging disease trends and travel health risks.",
      tags: ["WHO", "CDC / ECDC", "Travel Corridors"],
      icon: "globe",
      accent: "#0F766E",
    },
    {
      num: "05",
      title: "Digital Twin & Predictive Analytics",
      desc: "Delivers virtual airport visualization, passenger-flow analysis, health-risk overlays, and scenario simulations for proactive planning and resource allocation.",
      tags: ["Digital Twin", "Flow Simulation", "Risk Overlays"],
      icon: "layers",
      accent: "#1D4ED8",
    },
    {
      num: "06",
      title: "Secure & Scalable Infrastructure",
      desc: "Edge-to-cloud architecture with encryption, role-based access, audit trails, privacy controls, and standards-based integration for HL7, FHIR, and airport systems.",
      tags: ["Edge-to-Cloud", "HL7 & FHIR", "RBAC & Audit"],
      icon: "lock",
      accent: "#0F766E",
    },
  ] as CoreCapability[],
  sensors: [
    {
      name: "Thermal Imaging",
      signal: "High-precision contactless skin temperature profiling",
      icon: "thermal",
      accent: "#1D4ED8",
    },
    {
      name: "RGB Cameras",
      signal: "Visual alignment, throughput tracking & queue dynamics",
      icon: "camera",
      accent: "#0F766E",
    },
    {
      name: "NIR / Hyperspectral",
      signal: "Non-invasive spectral & micro-vascular physiological cues",
      icon: "insights",
      accent: "#1D4ED8",
    },
    {
      name: "mmWave Radar",
      signal: "Contactless respiratory & cardiopulmonary rhythm sensing",
      icon: "radar",
      accent: "#0F766E",
    },
    {
      name: "Acoustic Sensors",
      signal: "Ambient acoustic anomaly & respiratory event detection",
      icon: "acoustic",
      accent: "#1D4ED8",
    },
    {
      name: "Environmental Monitoring",
      signal: "Gate air-quality, aerosol & ambient bio-environmental telemetry",
      icon: "sensors",
      accent: "#0F766E",
    },
  ] as SensorModality[],
};
