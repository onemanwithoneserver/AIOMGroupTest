import type { MedisysCertificationCardItem } from "../shared";

export const medisysCertificationsHeader = {
  badge: "HEALTHCARE COMPLIANCE & INTEROPERABILITY",
  headlineLead: "Clinical Standards &",
  headlineAccent: "Product Certifications",
  subtitle:
    "MEDISYS™ is engineered around national digital health registries, open clinical interoperability APIs, and cross-border patient data privacy regulations.",
  summaryPills: [
    { label: "ABHA / ABDM", accent: "#1D4ED8" },
    { label: "HL7 / FHIR", accent: "#0F766E" },
    { label: "GDPR & PDPA", accent: "#0369A1" },
    { label: "HIPAA", accent: "#6D28D9" },
  ],
};

export const medisysCertificationsList: MedisysCertificationCardItem[] = [
  {
    id: "abha-abdm",
    code: "ABHA / ABDM",
    title: "Ayushman Bharat Digital Mission",
    category: "National Health Stack",
    status: "ABDM Ready",
    desc: "Architected for ABDM M1/M2/M3 workflows — supporting ABHA Health ID verification, Consent Manager approvals, HIU/HIP linkage, and digital PHR exchange.",
    icon: "ehr",
    accent: "#1D4ED8",
    tags: ["ABHA Verification", "Consent Manager", "HIU / HIP Sync"],
  },
  {
    id: "hl7-fhir",
    code: "HL7 / FHIR",
    title: "Clinical Interoperability",
    category: "Health Data Exchange",
    status: "Supported",
    desc: "Native HL7 v2/v3 messaging and FHIR R4 API contracts connecting hospital departments with laboratory analyzers (LIS), PACS/RIS imaging, and TPA insurers.",
    icon: "network",
    accent: "#0F766E",
    tags: ["HL7 v2 / v3", "FHIR R4 APIs", "LIMS & PACS"],
  },
  {
    id: "gdpr-pdpa",
    code: "GDPR & PDPA",
    title: "Patient Data Privacy & Sovereignty",
    category: "Global Health Privacy",
    status: "Aligned",
    desc: "Privacy-first stewardship aligned with Malaysia PDPA, European GDPR, and India's DPDP Act 2023 — enforcing granular patient consent and localized data residency.",
    icon: "government",
    accent: "#0369A1",
    tags: ["PDPA Malaysia", "GDPR Aligned", "DPDP Act 2023"],
  },
  {
    id: "hipaa",
    code: "HIPAA",
    title: "Healthcare Data Protection",
    category: "Clinical PHI Safeguards",
    status: "Aligned",
    desc: "Role-based clinical permissions, tamper-evident audit logs, and AES-256 encryption protecting Protected Health Information (PHI) from registration to discharge.",
    icon: "heart",
    accent: "#6D28D9",
    tags: ["PHI Safeguards", "Clinical RBAC", "Audit Trails"],
  },
];
