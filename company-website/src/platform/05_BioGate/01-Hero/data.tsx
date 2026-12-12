import type { PageView } from "../../../components/store/useAppStore";

export interface BioGateSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const bioGateHeroData = {
  eyebrow: "AI-Powered Biosecurity & Health Intelligence Platform",
  headlineTop: "Predict. Protect. Prevent.",
  headlineAccent: "Intelligent Airport Biosecurity.",
  subtitle:
    "BIOGATE 2035 transforms passenger health screening through contactless multi-modal sensors, AI-driven risk analysis, and real-time global health intelligence.",
  primaryCta: "Request a Demonstration",
  secondaryCta: "Explore BIOGATE 2035",
  standards: [
    { title: "6 Contactless Sensors", detail: "Thermal, NIR, mmWave & Acoustic" },
    { title: "Digital Twin + Copilot", detail: "Live airport flow intelligence" },
    { title: "HL7 · FHIR · WHO", detail: "Edge-to-cloud health security" },
  ],
};
