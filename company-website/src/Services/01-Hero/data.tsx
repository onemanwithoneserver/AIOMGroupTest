import type { PageView } from "../../components/store/useAppStore";

export interface ServicesHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const servicesHeroData = {
  eyebrow: "AIOM Engineering Practices",
  headlineTop: "Engineering",
  headlineAccent: "End-to-End Technology",
  headlineEnd: "Built to Scale",
  subtitle:
    "Eight dedicated engineering practices spanning enterprise software, applied AI, sovereign cloud, mobile, web, UI/UX, zero-trust security, and governed data platforms.",
  primaryCta: "Schedule Consultation",
  secondaryCta: "Explore All 8 Disciplines",
  metrics: [
    { value: "8", label: "Core Practices" },
    { value: "40+", label: "Enterprise Clients" },
    { value: "99.9%", label: "Uptime SLA" },
  ],
};
