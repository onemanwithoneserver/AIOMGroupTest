import type { BioGateIconKey } from "../shared";

export interface AirportPartner {
  title: string;
  desc: string;
  icon: BioGateIconKey;
  accent: string;
}

export interface ScreeningComparison {
  traditional: string;
  biogate: string;
}

export const connectedEcosystemData = {
  eyebrow: "INTEROPERABLE ECOSYSTEM",
  titleStart: "Designed for ",
  titleAccent: "Connected Airport Ecosystems",
  subtitle:
    "Built on open healthcare and aviation standards (HL7, FHIR, and airport information systems) to unify stakeholders across borders and terminals.",
  partners: [
    {
      title: "International Airports & Operators",
      desc: "Terminal-wide screening, lane orchestration, and real-time passenger throughput visibility.",
      icon: "flight",
      accent: "#1D4ED8",
    },
    {
      title: "Immigration & Border-Control Systems",
      desc: "Seamless coordination between contactless health checkpoints and border clearance workflows.",
      icon: "admin",
      accent: "#0F766E",
    },
    {
      title: "Public Health Authorities",
      desc: "Direct anomaly reporting, risk intelligence feeds, and rapid outbreak containment readiness.",
      icon: "health",
      accent: "#1D4ED8",
    },
    {
      title: "Hospital & Healthcare Ecosystems",
      desc: "Standards-based HL7 & FHIR handoffs for secondary clinical evaluation and referral.",
      icon: "hospital",
      accent: "#0F766E",
    },
    {
      title: "Global Health Intelligence Networks",
      desc: "Live integration with WHO, CDC/ECDC, and national disease surveillance advisories.",
      icon: "globe",
      accent: "#1D4ED8",
    },
    {
      title: "Airport Operations & Passenger Systems",
      desc: "Synchronized flight arrival schedules, gate allocations, and operational dashboards.",
      icon: "hub",
      accent: "#0F766E",
    },
  ] as AirportPartner[],
  transformEyebrow: "TRANSFORMATION",
  transformTitleStart: "Transforming ",
  transformTitleAccent: "Airport Health Security",
  comparisons: [
    {
      traditional: "Disconnected screening processes",
      biogate: "Unified intelligent screening ecosystem",
    },
    {
      traditional: "Limited real-time visibility",
      biogate: "Live airport-wide monitoring",
    },
    {
      traditional: "Manual risk identification",
      biogate: "AI-assisted anomaly detection",
    },
    {
      traditional: "Reactive response",
      biogate: "Predictive operational intelligence",
    },
    {
      traditional: "Isolated information systems",
      biogate: "Integrated global health intelligence",
    },
  ] as ScreeningComparison[],
  missionTitle: "AIOM Group — Engineering Intelligence. Enabling a Safer Future.",
  missionSubtitle:
    "BIOGATE 2035 represents AIOM Group’s vision of creating smarter, safer, and more resilient airport ecosystems through Artificial Intelligence, intelligent sensing, and connected health intelligence.",
};
