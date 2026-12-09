import type { Icon3DName } from "../../components/ui/Icon3D";
import {
  useAppStore,
  type PageView,
  type ServiceId,
} from "../../components/store/useAppStore";

export interface ServicesSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface ExactServiceCardItem {
  id: ServiceId;
  href: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: Icon3DName;
  iconBgGradient: string;
  iconGlowColor: string;
  topGradient: string;
}

export const servicesHeader = {
  badge: "Our Services",
  headlineLead: "End-to-End",
  headlineAccent: "Technology Services",
};

export const exactServiceCards: ExactServiceCardItem[] = [
  {
    id: "software",
    href: "/services/software-development.html",
    title: "Software Development",
    desc: "Custom enterprise applications built on modern architectures - highly scalable, impeccably secure, and easily maintainable for long-term growth.",
    bullets: [
      "Microservices Architecture",
      "API Integration",
      "Legacy Modernization",
    ],
    icon: "code",
    iconBgGradient: "#4F46E5",
    iconGlowColor: "transparent",
    topGradient: "#4F46E5",
  },
  {
    id: "ai",
    href: "/services/ai-solutions.html",
    title: "AI Solutions",
    desc: "Machine learning, Natural Language Processing (NLP), computer vision, and generative AI deeply integrated into your core business workflows.",
    bullets: [
      "Predictive Analytics",
      "Automated Decision Making",
      "Custom LLM Training",
    ],
    icon: "agent",
    iconBgGradient: "#0D9488",
    iconGlowColor: "transparent",
    topGradient: "#0D9488",
  },
  {
    id: "cloud",
    href: "/services/cloud-infrastructure.html",
    title: "Cloud Services",
    desc: "Comprehensive AWS, Azure, and GCP architecture, seamless cloud migration, resilient DevOps pipelines, and managed 24/7 cloud operations.",
    bullets: ["Serverless Computing", "CI/CD Automation", "Cost Optimization"],
    icon: "cloud",
    iconBgGradient: "#0284C7",
    iconGlowColor: "transparent",
    topGradient: "#0284C7",
  },
  {
    id: "mobile",
    href: "/services/mobile-apps.html",
    title: "Mobile App Development",
    desc: "High-performance native iOS, Android, and cross-platform React Native applications with polished UX and highly robust backend API integrations.",
    bullets: [
      "Cross-Platform Development",
      "Offline Synchronization",
      "IoT Connectivity",
    ],
    icon: "phone",
    iconBgGradient: "#EA580C",
    iconGlowColor: "transparent",
    topGradient: "#EA580C",
  },
  {
    id: "web",
    href: "/services/web-development.html",
    title: "Web Development",
    desc: "Performant web portals, dynamic dashboards, and enterprise SaaS products built with React, Next.js, and modern high-speed tech stacks.",
    bullets: [
      "Progressive Web Apps (PWA)",
      "Real-time Dashboards",
      "E-commerce Solutions",
    ],
    icon: "browser",
    iconBgGradient: "#2563EB",
    iconGlowColor: "transparent",
    topGradient: "#2563EB",
  },
  {
    id: "uiux",
    href: "/services/ui-ux-design.html",
    title: "UI/UX Design",
    desc: "Human-centered design systems, intricate low/high-fidelity wireframes, and highly interactive prototypes that boost conversion rates and user delight.",
    bullets: [
      "User Research & Testing",
      "Design Systems",
      "Interaction Design",
    ],
    icon: "pen",
    iconBgGradient: "#DB2777",
    iconGlowColor: "transparent",
    topGradient: "#DB2777",
  },
  {
    id: "cybersecurity",
    href: "/services/cybersecurity.html",
    title: "Cybersecurity",
    desc: "Proactive threat detection, rigorous penetration testing, and compliance-driven security frameworks to safeguard your digital assets against evolving threats.",
    bullets: [
      "Vulnerability Assessments",
      "Data Encryption",
      "Incident Response",
    ],
    icon: "shield",
    iconBgGradient: "#E11D48",
    iconGlowColor: "transparent",
    topGradient: "#E11D48",
  },
  {
    id: "data",
    href: "/services/data-engineering.html",
    title: "Data Engineering",
    desc: "Building resilient data pipelines, scalable data lakes, and real-time warehousing solutions that turn raw data into actionable enterprise intelligence.",
    bullets: [
      "ETL / ELT Pipelines",
      "Big Data Processing",
      "Data Governance",
    ],
    icon: "database",
    iconBgGradient: "#7C3AED",
    iconGlowColor: "transparent",
    topGradient: "#7C3AED",
  },
];

export function handleServiceInquiry(
  e: React.MouseEvent<HTMLAnchorElement>,
  serviceId: ServiceId,
  onNavigate?: (page: PageView, hash?: string) => void
) {
  e.preventDefault();
  useAppStore.getState().setSelectedServiceId(serviceId);
  if (onNavigate) {
    onNavigate("services", `#service-${serviceId}`);
  }
}
