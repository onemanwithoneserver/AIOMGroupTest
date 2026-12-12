import type { PageView } from "../../../components/store/useAppStore";

export interface MedisysSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface MedisysHeroStandard {
  title: string;
  detail: string;
}

export const medisysHeroData = {
  eyebrow: "PULSENEX · MEDISYS™",
  headlineTop: "One Connected",
  headlineAccent: "Hospital Platform",
  subtitle:
    "Unifying clinical care, diagnostics, pharmacy, billing, and administration on a single real-time hospital operating system.",
  primaryCta: "Book a MEDISYS Demo",
  secondaryCta: "Explore Platform",
  standards: [
    {
      title: "Unified Patient Record",
      detail: "OPD, IPD, ER & OT synced",
    },
    {
      title: "Order-to-Bill Traceable",
      detail: "Lab, Pharmacy & Inventory",
    },
    {
      title: "Inbuilt LATA & EasyDoc",
      detail: "Claims & Patient App ready",
    },
  ] satisfies MedisysHeroStandard[],
};
