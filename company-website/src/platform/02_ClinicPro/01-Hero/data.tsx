import type { PageView } from "../../../components/store/useAppStore";

export interface ClinicProSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface ClinicProStandard {
  title: string;
  detail: string;
}

export const clinicProHeroData = {
  eyebrow: "PULSENEX · CLINICPRO",
  headlineTop: "One Intelligent Platform.",
  headlineAccent: "Every Clinic. Every Branch.",
  subtitle:
    "AI-powered clinic management for GP, Dental, and Wellness practices — uniting consultations, voice-to-text notes, inventory, and multi-branch oversight.",
  primaryCta: "Book a ClinicPro Demo",
  secondaryCta: "Explore Platform",
  standards: [
    {
      title: "GP, Dental & Wellness",
      detail: "Configurable per clinic type",
    },
    {
      title: "AI & Voice-to-Text",
      detail: "Doctors approve every note",
    },
    {
      title: "Multi-Branch & PDPA",
      detail: "Central control, local agility",
    },
  ] satisfies ClinicProStandard[],
};
