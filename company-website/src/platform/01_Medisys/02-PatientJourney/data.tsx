import type { MedisysIconKey } from "../shared";

export interface JourneyStep {
  num: number;
  title: string;
  detail: string;
  tone: "blue" | "orange";
  icon: MedisysIconKey;
  image: string;
}

export interface SharedDataItem {
  label: string;
  icon: MedisysIconKey;
  color: string;
}

export interface CarePathway {
  id: "opd" | "ipd" | "emergency";
  title: string;
  flow: string;
  icon: MedisysIconKey;
  image: string;
  gradient: string;
  activeSteps: number[];
}

export const patientJourneyData = {
  eyebrow: "PATIENT JOURNEY",
  titleLead: "Registration to Discharge — Captured Once,",
  titleAccent: "Used Everywhere",
  subtitle: "A seamless, connected patient journey across all departments.",
  steps: [
    {
      num: 1,
      title: "Registration",
      detail: "Patient onboarding and identification",
      tone: "blue",
      icon: "personAdd",
      image: "/images/medisys/hospital-hub.jpg",
    },
    {
      num: 2,
      title: "Appointment / Queue",
      detail: "Manage appointments and queue efficiently",
      tone: "blue",
      icon: "calendar",
      image: "/images/medisys/clinical-care.jpg",
    },
    {
      num: 3,
      title: "Consultation",
      detail: "Clinical consultation and care planning",
      tone: "blue",
      icon: "doctor",
      image: "/images/medisys/clinical-care.jpg",
    },
    {
      num: 4,
      title: "Investigation",
      detail: "Laboratory & radiology diagnostics",
      tone: "blue",
      icon: "lab",
      image: "/images/medisys/lab-diagnostics.jpg",
    },
    {
      num: 5,
      title: "Diagnosis / Treatment",
      detail: "Treatment plan and clinical orders",
      tone: "blue",
      icon: "document",
      image: "/images/medisys/lab-diagnostics.jpg",
    },
    {
      num: 6,
      title: "Pharmacy",
      detail: "Medication dispensing and stock management",
      tone: "orange",
      icon: "pill",
      image: "/images/medisys/pharmacy-banner.jpg",
    },
    {
      num: 7,
      title: "Admission or Discharge",
      detail: "Inpatient care, transfer and discharge process",
      tone: "orange",
      icon: "bed",
      image: "/images/medisys/inpatient-ward.jpg",
    },
    {
      num: 8,
      title: "Billing & Follow-up",
      detail: "Accurate billing and post-visit follow-up",
      tone: "orange",
      icon: "billing",
      image: "/images/medisys/telehealth-care.jpg",
    },
  ] satisfies JourneyStep[],
  sharedItems: [
    { label: "Patient Identity", icon: "user", color: "#0070D2" },
    { label: "Clinical Notes", icon: "document", color: "#0070D2" },
    { label: "Orders", icon: "receipt", color: "#0284C7" },
    { label: "Results", icon: "lab", color: "#EA6B1F" },
    { label: "Prescriptions", icon: "pill", color: "#0070D2" },
    { label: "Consumables", icon: "inventory", color: "#EA6B1F" },
    { label: "Charges", icon: "wallet", color: "#EA6B1F" },
  ] satisfies SharedDataItem[],
  pathways: [
    {
      id: "opd",
      title: "OPD Pathway",
      flow: "Registration and queue → consultation → orders to laboratory → e-prescription to pharmacy → consolidated OPD bill and follow-up date.",
      icon: "doctor",
      image: "/images/medisys/clinical-care.jpg",
      gradient:
        "linear-gradient(120deg, rgba(0,112,210,0.94) 0%, rgba(14,132,226,0.86) 58%, rgba(2,132,199,0.72) 100%)",
      activeSteps: [1, 2, 3, 4, 5, 6, 8],
    },
    {
      id: "ipd",
      title: "IPD Pathway",
      flow: "Admission from OPD or emergency → bed allocation → doctor and nursing notes → orders and medication → transfers → discharge summary and final bill.",
      icon: "bed",
      image: "/images/medisys/inpatient-ward.jpg",
      gradient:
        "linear-gradient(120deg, rgba(234,107,31,0.95) 0%, rgba(242,130,36,0.88) 58%, rgba(245,158,11,0.74) 100%)",
      activeSteps: [1, 3, 4, 5, 6, 7, 8],
    },
    {
      id: "emergency",
      title: "Emergency Pathway",
      flow: "Quick registration (details completed later) → triage priority → immediate orders → escalation to ICU, theatre or admission, with charges captured in real time.",
      icon: "emergency",
      image: "/images/medisys/emergency-bay.jpg",
      gradient:
        "linear-gradient(120deg, rgba(11,30,71,0.95) 0%, rgba(19,49,108,0.89) 60%, rgba(15,38,86,0.76) 100%)",
      activeSteps: [1, 4, 5, 6, 7, 8],
    },
  ] satisfies CarePathway[],
};
