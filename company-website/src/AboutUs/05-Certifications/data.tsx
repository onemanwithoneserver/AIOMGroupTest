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
  desc: string;
  icon: Icon3DName;
  accent: string;
  tags: string[];
}

export const certificationsHeader = {
  badge: "CERTIFICATIONS & COMPLIANCE",
  headlineLead: "Global Security &",
  headlineAccent: "Interoperability Standards",
  subtitle:
    "Every AIOM platform—from sovereign cloud infrastructure to PulseNeX healthcare ecosystems and BIOGATE biosecurity—is architected around strict international security, data privacy, and clinical interoperability frameworks.",
  summaryPills: [
    "ISO 27001 / 27701",
    "SOC 2",
    "HIPAA",
    "HL7 / FHIR",
    "ABHA / ABDM",
    "GDPR & PDPA",
    "ITIL & Agile CoE",
  ],
};

export const certificationsList: CertificationItem[] = [
  {
    id: "iso",
    code: "ISO 27001 / 27701",
    title: "Information Security & Privacy",
    category: "Security Governance",
    desc: "End-to-end encryption, Zero-Trust access architecture, continuous auditability, and structured risk governance across enterprise cloud and edge workloads.",
    icon: "shield",
    accent: "#1D4ED8",
    tags: ["Zero-Trust", "AES-256 Encryption", "Audit Trails"],
  },
  {
    id: "soc2",
    code: "SOC 2",
    title: "Enterprise Trust & Assurance",
    category: "Operational Controls",
    desc: "Service organization controls engineered for high-availability cloud operations, processing integrity, disaster recovery, and strict data confidentiality.",
    icon: "lock",
    accent: "#0D9488",
    tags: ["99.9% Uptime", "Multi-Region DR", "Continuous Monitoring"],
  },
  {
    id: "hipaa",
    code: "HIPAA",
    title: "Healthcare Data Protection",
    category: "Clinical Privacy",
    desc: "Purpose-built safeguards for protected health information (PHI), patient consent workflows, and role-based clinical access across MediVault and PulseNeX.",
    icon: "heart",
    accent: "#E11D48",
    tags: ["PHI Safeguards", "Consent Management", "Clinical RBAC"],
  },
  {
    id: "hl7-fhir",
    code: "HL7 / FHIR & ABHA",
    title: "Healthcare Interoperability",
    category: "Health Standards",
    desc: "Architected to support ABHA / ABDM integration alongside HL7 and FHIR protocols, enabling seamless clinical data exchange across hospitals, labs, and insurers.",
    icon: "network",
    accent: "#7C3AED",
    tags: ["HL7 v2/v3", "FHIR APIs", "ABHA Ready"],
  },
  {
    id: "gdpr-pdpa",
    code: "GDPR & PDPA",
    title: "Privacy-First Architecture",
    category: "Global Data Privacy",
    desc: "Compliant with regional PDPA (Malaysia & Asia-Pacific) and European GDPR privacy mandates, ensuring lawful data stewardship for global enterprises and airports.",
    icon: "government",
    accent: "#0891B2",
    tags: ["PDPA Malaysia", "GDPR Aligned", "Data Sovereignty"],
  },
  {
    id: "itil-agile",
    code: "ITIL & Agile CoE",
    title: "Delivery & Process Maturity",
    category: "Quality Management",
    desc: "Metrics-driven ITIL and Agile software delivery backed by automated CI/CD pipelines, configuration drift governance, and full change traceability.",
    icon: "code",
    accent: "#047857",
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
