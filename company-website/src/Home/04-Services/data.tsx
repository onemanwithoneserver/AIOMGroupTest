import type { Icon3DName } from "../../components/ui/Icon3D";

export interface ExactServiceCardItem {
  id: string;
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
    iconBgGradient: "linear-gradient(140deg, #A5B4FC 0%, #4F46E5 52%, #1E1B4B 100%)",
    iconGlowColor: "rgba(79, 70, 229, 0.45)",
    topGradient: "linear-gradient(90deg, #38bdf8, #818cf8, #34d399, #38bdf8)",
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
    iconBgGradient: "linear-gradient(140deg, #5EEAD4 0%, #0D9488 52%, #115E59 100%)",
    iconGlowColor: "rgba(13, 148, 136, 0.45)",
    topGradient: "linear-gradient(90deg, #a78bfa, #f472b6, #fb923c, #a78bfa)",
  },
  {
    id: "cloud",
    href: "/services/cloud-infrastructure.html",
    title: "Cloud Services",
    desc: "Comprehensive AWS, Azure, and GCP architecture, seamless cloud migration, resilient DevOps pipelines, and managed 24/7 cloud operations.",
    bullets: ["Serverless Computing", "CI/CD Automation", "Cost Optimization"],
    icon: "cloud",
    iconBgGradient: "linear-gradient(140deg, #67E8F9 0%, #0284C7 52%, #0C4A6E 100%)",
    iconGlowColor: "rgba(2, 132, 199, 0.45)",
    topGradient: "linear-gradient(90deg, #2dd4bf, #38bdf8, #818cf8, #2dd4bf)",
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
    iconBgGradient: "linear-gradient(140deg, #FDBA74 0%, #EA580C 52%, #7C2D12 100%)",
    iconGlowColor: "rgba(234, 88, 12, 0.45)",
    topGradient: "linear-gradient(90deg, #fb923c, #fb7185, #c084fc, #fb923c)",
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
    iconBgGradient: "linear-gradient(140deg, #93C5FD 0%, #2563EB 52%, #1E3A8A 100%)",
    iconGlowColor: "rgba(37, 99, 235, 0.45)",
    topGradient: "linear-gradient(90deg, #818cf8, #c084fc, #38bdf8, #818cf8)",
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
    iconBgGradient: "linear-gradient(140deg, #F9A8D4 0%, #EC4899 52%, #831843 100%)",
    iconGlowColor: "rgba(236, 72, 153, 0.45)",
    topGradient: "linear-gradient(90deg, #34d399, #38bdf8, #a78bfa, #34d399)",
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
    iconBgGradient: "linear-gradient(140deg, #FDA4AF 0%, #E11D48 52%, #881337 100%)",
    iconGlowColor: "rgba(225, 29, 72, 0.45)",
    topGradient: "linear-gradient(90deg, #f43f5e, #fb7185, #fb923c, #f43f5e)",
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
    iconBgGradient: "linear-gradient(140deg, #C4B5FD 0%, #7C3AED 52%, #3B0764 100%)",
    iconGlowColor: "rgba(124, 58, 237, 0.45)",
    topGradient: "linear-gradient(90deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4)",
  },
];

export function handleServiceInquiry(
  e: React.MouseEvent<HTMLAnchorElement>,
  serviceTitle: string
) {
  e.preventDefault();
  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
    contactEl.setAttribute("data-selected-service", serviceTitle);
  }
}
