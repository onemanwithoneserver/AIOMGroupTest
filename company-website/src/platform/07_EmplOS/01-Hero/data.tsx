import type { PageView } from "../../../components/store/useAppStore";

export interface EmplOSSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const emplOSHeroData = {
  eyebrow: "AIOM WORKFORCE · EMPLOS™",
  headlineTop: "Intelligent Workforce.",
  headlineAccent: "Smarter Organizations.",
  subtitle:
    "An AI-powered human capital and enterprise workforce platform uniting onboarding, attendance, multi-country payroll, claims, financial oversight, and analytics.",
  primaryCta: "Book an EmplOS™ Demo",
  secondaryCta: "Explore 10 Modules",
  standards: [
    {
      title: "10 Integrated Modules",
      detail: "HR, Payroll, Claims & BI",
    },
    {
      title: "Multi-Country Ready",
      detail: "Malaysia & India Statutory",
    },
    {
      title: "Enterprise RBAC",
      detail: "Multi-Entity & Audit Trails",
    },
  ],
};
