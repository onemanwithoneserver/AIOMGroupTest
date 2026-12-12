import type { ClinicProIconKey } from "../shared";

export const multiBranchData = {
  eyebrow: "MULTI-BRANCH ENTERPRISE",
  titleLead: "One Organisation,",
  titleAccent: "Many Branches",
  subtitle:
    "Centralised administration with local operational flexibility — built to scale from a single clinic to a multi-branch healthcare group.",
  hierarchy: [
    { label: "Healthcare Group", icon: "building" as ClinicProIconKey, color: "#0B2545" },
    { label: "Organisation", icon: "admin" as ClinicProIconKey, color: "#0F766E" },
    { label: "Branches", icon: "branch" as ClinicProIconKey, color: "#0284C7" },
    { label: "Clinic Types", icon: "hospital" as ClinicProIconKey, color: "#1D4ED8" },
    { label: "Doctors & Staff", icon: "doctor" as ClinicProIconKey, color: "#0F766E" },
    { label: "Patients", icon: "groups" as ClinicProIconKey, color: "#16A34A" },
  ],
  pillars: [
    {
      title: "Centralised control",
      detail: "Branch configuration, users, access and doctor allocation.",
      icon: "admin" as ClinicProIconKey,
      accent: "#0F766E",
    },
    {
      title: "Branch operations",
      detail: "Branch-level appointments, queues, billing and stock visibility.",
      icon: "branch" as ClinicProIconKey,
      accent: "#16A34A",
    },
    {
      title: "Group visibility",
      detail: "Consolidated dashboards and branch performance comparison.",
      icon: "reports" as ClinicProIconKey,
      accent: "#1D4ED8",
    },
  ],
  hubNodes: [
    {
      id: "gp",
      label: "GP Clinics",
      detail: "Consultations, prescriptions, lab orders, medical certs & referrals.",
      icon: "doctor" as ClinicProIconKey,
      color: "#0F766E",
    },
    {
      id: "dental",
      label: "Dental",
      detail: "Odontogram charting, crown/bridge lab orders, aligners & recalls.",
      icon: "dental" as ClinicProIconKey,
      color: "#16A34A",
    },
    {
      id: "wellness",
      label: "Wellness",
      detail: "Preventive care programmes, packages, memberships & supplements.",
      icon: "wellness" as ClinicProIconKey,
      color: "#16A34A",
    },
    {
      id: "ai",
      label: "AI Assistant",
      detail: "Natural-language queries on schedules, patients & branch metrics.",
      icon: "ai" as ClinicProIconKey,
      color: "#0F766E",
    },
    {
      id: "voice",
      label: "Voice-to-Text",
      detail: "Dictated clinical draft notes with doctor review and approval.",
      icon: "mic" as ClinicProIconKey,
      color: "#1D4ED8",
    },
    {
      id: "multi",
      label: "Multi-Branch",
      detail: "Centralised configuration with local branch autonomy and KPIs.",
      icon: "branch" as ClinicProIconKey,
      color: "#1D4ED8",
    },
  ],
  note: "Illustrative structure. Capabilities to be confirmed per deployment.",
};
