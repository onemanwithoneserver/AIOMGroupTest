import type { MedisysIconKey } from "../shared";

export interface SpecialtyCard {
  title: string;
  description: string;
  icon: MedisysIconKey;
  highlight?: boolean;
}

export interface DiagnosticStep {
  label: string;
  icon: MedisysIconKey;
  tone: "navy" | "blue" | "teal";
}

export interface TraceabilityRow {
  title: string;
  detail: string;
  icon: MedisysIconKey;
  advanced?: boolean;
}

export interface TraceabilityColumn {
  num: string;
  title: string;
  subtitle: string;
  icon: MedisysIconKey;
  image: string;
  headerGradient: string;
  badgeBg: string;
  rows: TraceabilityRow[];
}

export const specialtiesData = {
  eyebrow: "CLINICAL OPERATIONS",
  titleLead: "Configurable Workflows for",
  titleAccent: "Hospital Specialties",
  subtitle:
    "Specialized clinical workflows tailored to each department, within a unified platform.",
  cards: [
    {
      title: "Cardiology",
      description:
        "Consult, ECG/echo and lab orders tracked to results; cardiac admissions linked to ICU notes.",
      icon: "heart",
    },
    {
      title: "Critical Care",
      description:
        "ICU nursing charts, medication administration and handovers in one patient timeline.",
      icon: "monitor",
    },
    {
      title: "Neurology & Neurosurgery",
      description:
        "Specialist referrals, imaging requests and post-op neuro observations on a shared record.",
      icon: "brain",
    },
    {
      title: "Obstetrics & Gynecology",
      description:
        "Antenatal visits, delivery admission and newborn registration linked to the mother's record.",
      icon: "maternity",
    },
    {
      title: "Orthopedics & Surgery",
      description:
        "Pre-op checks, theatre scheduling, implant/consumable capture and post-op follow-up.",
      icon: "ortho",
    },
    {
      title: "Emergency",
      description:
        "Fast registration, triage level, escalation to ICU/theatre, charges captured at point of care.",
      icon: "emergency",
    },
    {
      title: "Lab & Radiology",
      description:
        "Electronic orders, sample/study status and results returned to the ordering clinician.",
      icon: "lab",
    },
    {
      title: "One record, every role",
      description:
        "Doctors, nurses, lab, radiology, pharmacy and billing teams see the same current patient information, with access by role.",
      icon: "storage",
      highlight: true,
    },
  ] satisfies SpecialtyCard[],
  footerNote:
    "WORKFLOW EXAMPLES — SPECIALTY-SPECIFIC CLINICAL FUNCTIONALITY TO BE VALIDATED IN DISCOVERY",
};

export const diagnosticsData = {
  eyebrow: "DIAGNOSTICS · CONNECTED CARE",
  titleLead: "Connecting Diagnostic Workflows to",
  titleAccent: "Clinical Care",
  subtitle:
    "From test request to verified result — with visibility across the patient journey.",
  heroImage: "/images/medisys/lab-diagnostics.jpg",
  heroAlt: "Modern hospital diagnostic laboratory with automated analyzers and clinical monitors",
  steps: [
    { label: "TEST ORDER", icon: "document", tone: "navy" },
    { label: "SAMPLE", icon: "science", tone: "blue" },
    { label: "PROCESSING", icon: "settings", tone: "navy" },
    { label: "VERIFICATION", icon: "audit", tone: "navy" },
    { label: "REPORT", icon: "reports", tone: "navy" },
    { label: "CLINICAL REVIEW", icon: "doctor", tone: "teal" },
  ] satisfies DiagnosticStep[],
  footerTags: [
    "Test ordering",
    "Sample tracking",
    "Result entry",
    "Reporting",
    "Configured hospital integration",
  ],
};

export const traceabilityData = {
  eyebrow: "PHARMACY · LABORATORY · INVENTORY",
  titleLead: "Traceability from",
  titleAccent: "Order to Stock to Bill",
  subtitle:
    "End-to-end tracking of tests, medications and supplies across the hospital.",
  columns: [
    {
      num: "01",
      title: "Laboratory",
      subtitle: "From Test Order to Result",
      icon: "lab",
      image: "/images/medisys/lab-diagnostics.jpg",
      headerGradient:
        "linear-gradient(110deg, rgba(0,112,210,0.94) 0%, rgba(11,76,158,0.82) 60%, rgba(11,30,71,0.52) 100%)",
      badgeBg: "#0B1E47",
      rows: [
        {
          title: "Doctor's electronic order",
          detail: "Test ordered from OPD/IPD/EMR",
          icon: "document",
        },
        {
          title: "Sample collection & labelling",
          detail: "Barcode-based sample tracking",
          icon: "science",
        },
        {
          title: "Processing & result entry",
          detail: "Analyzer integration, result capture",
          icon: "workflow",
        },
        {
          title: "Verification & release",
          detail: "Authorized review and report dispatch",
          icon: "check",
        },
        {
          title: "Analyzer interfacing",
          detail: "Auto result capture and data validation",
          icon: "settings",
          advanced: true,
        },
      ],
    },
    {
      num: "02",
      title: "Pharmacy",
      subtitle: "From Prescription to Dispensing",
      icon: "pill",
      image: "/images/medisys/pharmacy-banner.jpg",
      headerGradient:
        "linear-gradient(110deg, rgba(234,107,31,0.95) 0%, rgba(217,92,22,0.84) 60%, rgba(124,45,18,0.48) 100%)",
      badgeBg: "#EA6B1F",
      rows: [
        {
          title: "Prescription received from OPD/IPD",
          detail: "Electronic prescription and clinical validation",
          icon: "document",
        },
        {
          title: "Dispensing against prescription",
          detail: "Stock check, drug interaction and approval",
          icon: "pill",
        },
        {
          title: "Pharmacy billing",
          detail: "OP/IP/OT/Emergency billing",
          icon: "billing",
        },
        {
          title: "Consumption reporting",
          detail: "Drug usage and controlled substance tracking",
          icon: "trending",
        },
        {
          title: "Batch & expiry tracking",
          detail: "Batch-wise dispensing and expiry alerts",
          icon: "inventory",
          advanced: true,
        },
      ],
    },
    {
      num: "03",
      title: "Inventory & Purchase",
      subtitle: "From Procurement to Usage",
      icon: "inventory",
      image: "/images/medisys/inventory-banner.jpg",
      headerGradient:
        "linear-gradient(110deg, rgba(11,30,71,0.95) 0%, rgba(16,54,117,0.86) 60%, rgba(11,30,71,0.55) 100%)",
      badgeBg: "#0B1E47",
      rows: [
        {
          title: "Purchase orders",
          detail: "Indent to PO approval workflow",
          icon: "cart",
        },
        {
          title: "Goods receipt (GRN)",
          detail: "Stock received and verified",
          icon: "receipt",
        },
        {
          title: "Stock issues & returns",
          detail: "Department issues, patient returns, adjustments",
          icon: "swap",
        },
        {
          title: "Vendor & stock reports",
          detail: "Vendor performance and stock analytics",
          icon: "groups",
        },
        {
          title: "Reorder alerts / multi-store",
          detail: "Minimum stock alerts and multi-location support",
          icon: "bell",
          advanced: true,
        },
      ],
    },
  ] satisfies TraceabilityColumn[],
  ribbon: [
    { num: 1, title: "Order", detail: "Test / Prescription / Purchase Request", icon: "document" as const },
    { num: 2, title: "Process", detail: "Sample / Dispense / Receive Stock", icon: "lab" as const },
    { num: 3, title: "Stock Update", detail: "Real-time inventory movement", icon: "storage" as const },
    { num: 4, title: "Billing", detail: "Patient / Department / Insurance", icon: "billing" as const },
    { num: 5, title: "Reports", detail: "Usage, consumption & financial reporting", icon: "reports" as const },
  ],
  advancedNote: "Advanced integration — to be confirmed during product verification.",
  outcomeNote: "every test, dispensed item and stock movement traceable to a patient, user and bill.",
};
