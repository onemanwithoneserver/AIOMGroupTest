import type { Icon3DName } from "../../components/ui/Icon3D";

export interface ExactServiceCardItem {
  id: string;
  href: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: Icon3DName;
  topGradient: string;
}

export const servicesHeader = {
  badge: "Our Services",
  headlineLead: "End-to-End",
  headlineAccent: "Technology Services",
  subtitle:
    "From initial concept and architectural design to global deployment and maintenance - we cover every dimension of enterprise technology.",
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
    icon: "spark",
    topGradient: "linear-gradient(90deg, #a78bfa, #f472b6, #fb923c, #a78bfa)",
  },
  {
    id: "cloud",
    href: "/services/cloud-infrastructure.html",
    title: "Cloud Services",
    desc: "Comprehensive AWS, Azure, and GCP architecture, seamless cloud migration, resilient DevOps pipelines, and managed 24/7 cloud operations.",
    bullets: ["Serverless Computing", "CI/CD Automation", "Cost Optimization"],
    icon: "cloud",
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
