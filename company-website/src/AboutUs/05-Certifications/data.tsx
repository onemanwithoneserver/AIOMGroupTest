import { contactChannels } from "../../components/data/siteData";
import type { Icon3DName } from "../../components/ui/Icon3D";
import type { PageView } from "../../components/store/useAppStore";

export interface CertificationsProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  category: string;
  status: "In Progress" | "Aligned" | "Supported" | "Practised";
  desc: string;
  icon: Icon3DName;
  accent: string;
  tags: string[];
}

export const certificationsHeader = {
  badge: "COMPANY CERTIFICATIONS & GOVERNANCE",
  headlineLead: "ISO 27001 / 9001 &",
  headlineAccent: "Corporate Assurance",
  subtitle:
    "AIOM Group operates under ISO 27001 information security, ISO 9001 quality management, and disciplined CoE engineering controls across our Malaysia, India, Sri Lanka, and UAE delivery hubs.",
  summaryPills: [
    "ISO 27001",
    "ISO 9001",
    "SOC 2",
    "ITIL & Agile CoE",
  ],
};

export const certificationsList: CertificationItem[] = [
  {
    id: "iso-27001",
    code: "ISO 27001",
    title: "Information Security Management",
    category: "Corporate Security",
    status: "In Progress",
    desc: "Enterprise-wide Information Security Management System (ISMS) enforcing Zero-Trust access architecture, AES-256 encryption, and continuous auditability across delivery hubs.",
    icon: "shield",
    accent: "#1D4ED8",
    tags: ["ISMS Governance", "Zero-Trust Access", "AES-256 Encryption"],
  },
  {
    id: "iso-9001",
    code: "ISO 9001",
    title: "Quality Management System",
    category: "Corporate Quality",
    status: "Aligned",
    desc: "Standardized Quality Management System (QMS) governing requirements engineering, automated QA verification, milestone traceability, and continuous process improvement.",
    icon: "star",
    accent: "#7C3AED",
    tags: ["SDLC Quality", "Automated QA", "Traceable Delivery"],
  },
  {
    id: "soc2",
    code: "SOC 2",
    title: "Enterprise Trust & Assurance",
    category: "Operational Controls",
    status: "In Progress",
    desc: "Operational controls aligned with high-availability cloud operations, processing integrity, multi-region disaster recovery, and strict client confidentiality.",
    icon: "lock",
    accent: "#0D9488",
    tags: ["High Availability", "Multi-Region DR", "Continuous Monitoring"],
  },
  {
    id: "itil-agile",
    code: "ITIL & Agile CoE",
    title: "Delivery & Process Maturity",
    category: "Engineering CoE",
    status: "Practised",
    desc: "Metrics-driven ITIL v4 and Agile software delivery backed by automated CI/CD pipelines, configuration drift governance, and full organizational accountability.",
    icon: "code",
    accent: "#D97706",
    tags: ["ITIL v4", "DevSecOps CI/CD", "Drift Assurance"],
  },
];

export const aboutCtaBanner = {
  eyebrow: "LET'S BUILD WHAT'S NEXT",
  title: "Ready to Transform Your Business?",
  fixedPrefix: "Ready",
  rotatingSuffixes: [
    "to Transform Your Business?",
    "to Modernize Your Enterprise?",
    "to Drive Innovation at Scale?",
    "to Transform Your Digital Ecosystem?",
  ] as const,
  primaryLabel: "Contact Our Team",
  secondaryLabel: "Explore Capabilities",
  email: contactChannels.email,
  website: contactChannels.website,
};
