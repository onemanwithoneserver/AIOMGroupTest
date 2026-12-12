import type { ClinicProIconKey } from "../shared";

export const coreCapabilitiesData = {
  eyebrow: "CORE CAPABILITIES",
  titleLead: "Every Workflow in",
  titleAccent: "One Connected Suite",
  subtitle:
    "Clinical operations, pharmacy inventory, proactive alerts, and PDPA-ready administration built into one cohesive system.",
  clinicalOperations: {
    title: "Clinical Operations",
    accent: "#1D4ED8",
    icon: "document" as ClinicProIconKey,
    modules: [
      "Executive Dashboard",
      "Dashboard",
      "Appointments",
      "Queue Management",
      "Today's Patients",
      "Public Queue Display",
      "Patient Master",
      "Consultation Sessions",
      "Billing",
      "Clinic Bills",
      "Retail & Supplements",
      "Medical Certificates",
      "Referral Letters",
      "Packages",
    ],
  },
  inventoryManagement: {
    title: "Inventory Management",
    accent: "#16A34A",
    icon: "inventory" as ClinicProIconKey,
    modules: [
      "Inventory Dashboard",
      "Medicine Master",
      "Goods Receipt Note",
      "Purchase Orders",
      "Stock Adjustment",
    ],
  },
  intelligencePillars: [
    {
      title: "Clinical Intelligence",
      accent: "#0F766E",
      icon: "bell" as ClinicProIconKey,
      items: [
        "Follow-up Intelligence",
        "Clinical Alerts",
        "Patient Risk / Attention List",
      ],
    },
    {
      title: "Insights & Analysis",
      accent: "#1D4ED8",
      icon: "reports" as ClinicProIconKey,
      items: [
        "Reports",
        "AI Insights",
        "Audit Trail",
        "Synchronisation",
      ],
    },
    {
      title: "Configuration & Admin",
      accent: "#16A34A",
      icon: "verified" as ClinicProIconKey,
      items: [
        "Suites",
        "Appointment Times",
        "System Parameters",
        "Masters",
        "Organisation",
        "Privacy & PDPA",
      ],
    },
  ],
};
