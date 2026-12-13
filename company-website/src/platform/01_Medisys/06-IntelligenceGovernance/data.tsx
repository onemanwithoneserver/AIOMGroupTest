import type { MedisysIconKey } from "../shared";

export const managementViewData = {
  eyebrow: "BILLING · FINANCE · MANAGEMENT INTELLIGENCE",
  badge: "ILLUSTRATIVE DEMO DATA",
  title: "A Daily Management View of the Hospital",
  kpis: [
    {
      value: "186",
      label: "OPD visits today",
      icon: "groups" as MedisysIconKey,
      color: "#0070D2",
      softBg: "#E8F3FF",
    },
    {
      value: "64",
      label: "IPD census",
      icon: "bed" as MedisysIconKey,
      color: "#0D7A7E",
      softBg: "#E6F7F5",
    },
    {
      value: "RM 158K",
      label: "Collections today",
      icon: "wallet" as MedisysIconKey,
      color: "#00A5A8",
      softBg: "#E5F8F8",
    },
    {
      value: "RM 420K",
      label: "Outstanding",
      icon: "billing" as MedisysIconKey,
      color: "#EA6B1F",
      softBg: "#FFF3E8",
      accentValue: true,
    },
    {
      value: "23",
      label: "Near-expiry items",
      icon: "warning" as MedisysIconKey,
      color: "#7C3AED",
      softBg: "#F3EDFF",
    },
  ],
  billingSeries: [
    { day: "Mon", billing: 7.1, collections: 5.7 },
    { day: "Tue", billing: 6.5, collections: 6.1 },
    { day: "Wed", billing: 7.9, collections: 6.7 },
    { day: "Thu", billing: 7.3, collections: 6.9 },
    { day: "Fri", billing: 8.3, collections: 7.3 },
    { day: "Sat", billing: 6.8, collections: 6.1 },
    { day: "Sun", billing: 4.5, collections: 4.0 },
  ],
  departmentRevenue: [
    { dept: "Cardiology", value: 42.0 },
    { dept: "Critical Care", value: 38.0 },
    { dept: "Pharmacy", value: 35.0 },
    { dept: "Ortho", value: 27.0 },
    { dept: "OBG", value: 24.0 },
    { dept: "Neuro", value: 21.0 },
    { dept: "Lab", value: 18.0 },
  ],
  highlights: [
    {
      title: "Charges captured at source",
      detail: "Services, consumables and medicines post to the bill as they are delivered.",
      icon: "billing" as MedisysIconKey,
      color: "#00A5A8",
    },
    {
      title: "Collections & outstanding",
      detail: "Daily cash, digital and credit positions with ageing of pending dues.",
      icon: "wallet" as MedisysIconKey,
      color: "#0070D2",
    },
    {
      title: "Department performance",
      detail: "Activity and revenue by specialty, plus pharmacy and lab contribution.",
      icon: "reports" as MedisysIconKey,
      color: "#EA6B1F",
    },
    {
      title: "Stock value & expiry",
      detail: "Inventory value and near-expiry items visible before they become losses.",
      icon: "inventory" as MedisysIconKey,
      color: "#7C3AED",
    },
  ],
};

export const governanceData = {
  eyebrow: "TECHNOLOGY · SECURITY · INTEGRATION",
  titleLead: "Governed Access Today,",
  titleAccent: "Integration by Design",
  coreControlsTitle: "Platform controls & governance",
  coreControlsSub: "Core approach — to be demonstrated",
  coreControls: [
    {
      title: "Role-based access",
      detail: "User roles and permissions by department and function.",
      icon: "groups" as MedisysIconKey,
    },
    {
      title: "Audit trails",
      detail: "User actions recorded for accountability and review.",
      icon: "audit" as MedisysIconKey,
    },
    {
      title: "Backup & recovery planning",
      detail: "Backup schedule and disaster-recovery plan agreed per deployment.",
      icon: "cloud" as MedisysIconKey,
    },
    {
      title: "Hosting options",
      detail: "Cloud or hospital-hosted; secure transmission designed for the chosen model.",
      icon: "storage" as MedisysIconKey,
    },
  ],
  integrationsTitle: "Integration & compliance",
  integrationsSub: "Subject to discovery & technical validation",
  integrations: [
    {
      title: "Lab equipment & PACS/RIS",
      detail: "Interfaces assessed per device, vendor and protocol.",
      icon: "monitor" as MedisysIconKey,
    },
    {
      title: "ABDM / ABHA",
      detail: "Potential integration, subject to technical validation and agreed scope.",
      icon: "badge" as MedisysIconKey,
    },
    {
      title: "Data protection",
      detail: "Alignment with GDPR, PDPA, DPDP Act 2023 and applicable clinical privacy rules.",
      icon: "shield" as MedisysIconKey,
    },
    {
      title: "Third-party systems",
      detail: "Accounting, TPA/insurance and other apps assessed case by case.",
      icon: "hub" as MedisysIconKey,
    },
  ],
  disclaimer:
    "Deployment-specific interfaces (LIS/RIS analyzers, TPA/insurance gateways, and ABDM milestone validation) are scoped and verified during hospital discovery.",
};

export const goLiveData = {
  eyebrow: "IMPLEMENTATION & PARTNERSHIP",
  badge: "INDICATIVE — SUBJECT TO DISCOVERY AND MUTUAL APPROVAL",
  titleLead: "A Phased Path to",
  titleAccent: "Go-Live",
  phases: [
    { label: "Assess", icon: "search" as MedisysIconKey, bg: "#E6F1FC", color: "#0B1E47" },
    { label: "Design", icon: "lightbulb" as MedisysIconKey, bg: "#E3F6F5", color: "#0D7A7E" },
    { label: "Build", icon: "settings" as MedisysIconKey, bg: "#DFF4F3", color: "#0D7A7E" },
    { label: "Prepare", icon: "document" as MedisysIconKey, bg: "#E3F4F8", color: "#0B4F6C" },
    { label: "Go-live", icon: "rocket" as MedisysIconKey, bg: "#DBEAFE", color: "#0B1E47" },
    { label: "Sustain", icon: "trending" as MedisysIconKey, bg: "#FFEDD5", color: "#9A3412" },
  ],
  rows: [
    { num: 1, label: "Discovery & requirements assessment", startCol: 0, span: 1.2, tone: "teal" as const },
    { num: 2, label: "Scope confirmation & solution design", startCol: 1, span: 1.25, tone: "teal" as const },
    { num: 3, label: "Configuration & approved customisation", startCol: 1.85, span: 1.45, tone: "teal" as const },
    { num: 4, label: "Data migration & integration assessment", startCol: 2.65, span: 1.3, tone: "teal" as const },
    { num: 5, label: "UAT & staff training", startCol: 3.3, span: 1.15, tone: "teal" as const },
    { num: 6, label: "Phased go-live & stabilisation", startCol: 4.1, span: 1.2, tone: "navy" as const },
    { num: 7, label: "Support, monitoring & continuous improvement", startCol: 5, span: 1.0, tone: "teal" as const },
  ],
  confirmHeading: "To confirm before the project plan is final:",
  confirmItems: [
    { label: "Bed count", icon: "bed" as MedisysIconKey },
    { label: "Departments", icon: "groups" as MedisysIconKey },
    { label: "Users", icon: "user" as MedisysIconKey },
    { label: "Infrastructure", icon: "storage" as MedisysIconKey },
    { label: "Integrations", icon: "hub" as MedisysIconKey },
    { label: "Data migration", icon: "cloud" as MedisysIconKey },
    { label: "Deployment model", icon: "settings" as MedisysIconKey },
  ],
  partnerStatement:
    "AIOM Group proposes to work with hospitals to build a practical, scalable digital hospital operations foundation.",
};
