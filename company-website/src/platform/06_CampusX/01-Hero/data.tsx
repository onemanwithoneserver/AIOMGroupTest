import type { PageView } from "../../../components/store/useAppStore";

export interface CampusXSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const campusXHeroData = {
  eyebrow: "AIOM EDUCATION · CAMPUS-X",
  headlineTop: "Intelligent Campus Management.",
  headlineAccent: "Connected Learning. Smarter Institutions.",
  subtitle:
    "An integrated Campus Management Platform uniting admissions, student records, academics, assessments, placements, and alumni engagement in one modular ecosystem.",
  primaryCta: "Request Campus-X Demo",
  secondaryCta: "Explore Lifecycle",
  standards: [
    {
      title: "6-Stage Lifecycle",
      detail: "Admissions to Alumni",
    },
    {
      title: "Multi-Campus Ready",
      detail: "Modular & Scalable",
    },
    {
      title: "Role-Based Access",
      detail: "Faculty, Students & Parents",
    },
  ],
};
