import type { MedisysIconKey } from "../shared";

export interface SpecialtyCard {
  title: string;
  description: string;
  icon: MedisysIconKey;
  accent: string;
  highlight?: boolean;
}

export interface DiagnosticStep {
  label: string;
  detail: string;
  icon: MedisysIconKey;
  accent: string;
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
  accent: string;
  rows: TraceabilityRow[];
}

export const specialtiesData = {
  eyebrow: "CLINICAL OPERATIONS",
  titleLead: "Department Workflows,",
  titleAccent: "Built to Connect",
  subtitle:
    "Specialty modules, diagnostic pipelines, and pharmacy traceability running off a single real-time clinical backbone.",
  cards: [
    {
      title: "Cardiology",
      description:
        "Consult, ECG/echo and lab orders tracked to results; cardiac admissions linked to ICU notes.",
      icon: "heart",
      accent: "#BE123C",
    },
    {
      title: "Critical Care",
      description:
        "ICU nursing charts, medication administration and handovers in one live patient timeline.",
      icon: "monitor",
      accent: "#1D4ED8",
    },
    {
      title: "Neurology & Surgery",
      description:
        "Specialist referrals, imaging requests and post-op neuro observations on a shared record.",
      icon: "brain",
      accent: "#6D28D9",
    },
    {
      title: "Obstetrics & Gynecology",
      description:
        "Antenatal visits, delivery admission and newborn registration linked to the mother's record.",
      icon: "maternity",
      accent: "#0F766E",
    },
    {
      title: "Orthopedics & OT",
      description:
        "Pre-op checks, theatre scheduling, implant/consumable capture and post-op follow-up.",
      icon: "ortho",
      accent: "#C2410C",
    },
    {
      title: "Emergency & Trauma",
      description:
        "Fast registration, triage level, escalation to ICU/theatre, charges captured at point of care.",
      icon: "emergency",
      accent: "#BE123C",
    },
    {
      title: "Lab & Radiology",
      description:
        "Electronic orders, sample/study status and verified results returned directly to the clinician.",
      icon: "lab",
      accent: "#0369A1",
    },
    {
      title: "One record, every role",
      description:
        "Doctors, nurses, lab, radiology, pharmacy and billing teams see the same live patient record — governed by role.",
      icon: "storage",
      accent: "#0F766E",
      highlight: true,
    },
  ] satisfies SpecialtyCard[],
  footerNote:
    "Workflow examples — specialty-specific clinical functionality is validated during hospital discovery.",
};

export const diagnosticsData = {
  eyebrow: "DIAGNOSTICS · CONNECTED CARE",
  titleLead: "Connecting Diagnostic Workflows to",
  titleAccent: "Clinical Care",
  subtitle:
    "From electronic clinician order to barcode tracking, analyzer results, and bedside reporting in one continuous loop.",
  heroImage: "/images/medisys/lab-diagnostics.jpg",
  heroAlt: "Modern hospital diagnostic laboratory with automated analyzers and clinical monitors",
  steps: [
    {
      label: "Test Order",
      detail: "Ordered electronically from OPD, IPD, or ER encounters.",
      icon: "document",
      accent: "#1D4ED8",
    },
    {
      label: "Sample Intake",
      detail: "Barcode-labelled specimen collection & chain of custody.",
      icon: "science",
      accent: "#0369A1",
    },
    {
      label: "Processing",
      detail: "Automated analyzer queue with real-time run status.",
      icon: "settings",
      accent: "#6D28D9",
    },
    {
      label: "Verification",
      detail: "Pathologist / radiologist sign-off & critical-value flags.",
      icon: "audit",
      accent: "#C2410C",
    },
    {
      label: "Report Dispatch",
      detail: "Structured report published instantly to patient EMR.",
      icon: "reports",
      accent: "#1D4ED8",
    },
    {
      label: "Clinical Review",
      detail: "Ordering physician reviews results & updates treatment.",
      icon: "doctor",
      accent: "#0F766E",
    },
  ] satisfies DiagnosticStep[],
  footerTags: [
    "Electronic ordering",
    "Barcode tracking",
    "Analyzer interfacing",
    "Critical alerts",
    "Instant EMR publish",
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
      accent: "#1D4ED8",
      rows: [
        {
          title: "Doctor's electronic order",
          detail: "Test ordered directly from OPD/IPD/EMR",
          icon: "document",
        },
        {
          title: "Sample collection & labelling",
          detail: "Barcode-based specimen tracking",
          icon: "science",
        },
        {
          title: "Processing & result entry",
          detail: "Analyzer integration & structured capture",
          icon: "workflow",
        },
        {
          title: "Verification & release",
          detail: "Authorized sign-off and report dispatch",
          icon: "check",
        },
        {
          title: "Analyzer interfacing",
          detail: "Auto result capture & validation",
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
      accent: "#C2410C",
      rows: [
        {
          title: "e-Prescription received",
          detail: "Electronic prescription & clinical validation",
          icon: "document",
        },
        {
          title: "Dispensing against Rx",
          detail: "Stock check, interaction alerts & approval",
          icon: "pill",
        },
        {
          title: "Pharmacy billing",
          detail: "Consolidated OP/IP/OT/ER billing",
          icon: "billing",
        },
        {
          title: "Consumption reporting",
          detail: "Drug usage & controlled-substance logs",
          icon: "trending",
        },
        {
          title: "Batch & expiry tracking",
          detail: "Batch-wise dispensing & near-expiry alerts",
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
      accent: "#0F766E",
      rows: [
        {
          title: "Purchase orders",
          detail: "Department indent to PO approval workflow",
          icon: "cart",
        },
        {
          title: "Goods receipt (GRN)",
          detail: "Received stock inspected & posted",
          icon: "receipt",
        },
        {
          title: "Stock issues & returns",
          detail: "Ward issues, patient returns & adjustments",
          icon: "swap",
        },
        {
          title: "Vendor & stock reports",
          detail: "Supplier performance & valuation analytics",
          icon: "groups",
        },
        {
          title: "Reorder & multi-store",
          detail: "Minimum stock alerts across locations",
          icon: "bell",
          advanced: true,
        },
      ],
    },
  ] satisfies TraceabilityColumn[],
  ribbon: [
    { num: 1, title: "Order", detail: "Test / Rx / Indent", icon: "document" as const },
    { num: 2, title: "Process", detail: "Sample / Dispense / GRN", icon: "lab" as const },
    { num: 3, title: "Stock Sync", detail: "Live inventory ledger", icon: "storage" as const },
    { num: 4, title: "Billing", detail: "Patient / TPA / Dept", icon: "billing" as const },
    { num: 5, title: "Analytics", detail: "Usage & financial reports", icon: "reports" as const },
  ],
  advancedNote: "Advanced integrations validated during hospital discovery.",
  outcomeNote:
    "Every test, dispensed item and stock movement traceable to a patient, user and bill.",
};
