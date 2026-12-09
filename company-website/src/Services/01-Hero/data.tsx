import type { PageView } from "../../components/store/useAppStore";

export interface ServicesHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface EngineeringStandardItem {
  title: string;
  detail: string;
}

export const servicesHeroData = {
  eyebrow: "OUR SERVICES",
  headlineTop: "What we can do",
  headlineAccent: "for you",
  subtitle:
    "Eight specialized engineering disciplines helping enterprises, hospitals, and governments modernize with confidence.",
  supportingCopy:
    "From system architecture and applied AI to sovereign cloud and continuous operations, our multidisciplinary engineering squads deliver across Kuala Lumpur, Hyderabad, and Kandy.",
  primaryCta: "Contact us",
  secondaryCta: "Explore services",
  standards: [
    {
      title: "Full IP Handover",
      detail: "Source, tests & runbooks",
    },
    {
      title: "Compliance-Aligned",
      detail: "ISO 27001, HIPAA & PDPA",
    },
    {
      title: "Architect-Led Scoping",
      detail: "Reply in one business day",
    },
  ] as EngineeringStandardItem[],
};
