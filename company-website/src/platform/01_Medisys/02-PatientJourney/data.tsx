import type { MedisysIconKey } from "../shared";

export interface JourneyStep {
  num: number;
  title: string;
  detail: string;
  accent: string;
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
  shortTitle: string;
  flow: string;
  icon: MedisysIconKey;
  accent: string;
  image: string;
  activeSteps: number[];
}

export const patientJourneyData = {
  eyebrow: "PATIENT JOURNEY",
  titleLead: "Captured Once,",
  titleAccent: "Used Everywhere",
  subtitle:
    "Follow how OPD, IPD, and Emergency care move seamlessly across a single shared hospital record without re-entry.",
  steps: [
    {
      num: 1,
      title: "Registration",
      detail: "Patient onboarding, unique UHID & demographic capture.",
      accent: "#1D4ED8",
      icon: "personAdd",
      image: "/images/medisys/hospital-hub.jpg",
    },
    {
      num: 2,
      title: "Appointment",
      detail: "Smart token queues, slot booking & check-in triage.",
      accent: "#0369A1",
      icon: "calendar",
      image: "/images/medisys/clinical-care.jpg",
    },
    {
      num: 3,
      title: "Consultation",
      detail: "Doctor EMR notes, vitals capture & care plan orders.",
      accent: "#0F766E",
      icon: "doctor",
      image: "/images/medisys/clinical-care.jpg",
    },
    {
      num: 4,
      title: "Investigation",
      detail: "Electronic lab & radiology orders with sample tracking.",
      accent: "#0369A1",
      icon: "lab",
      image: "/images/medisys/lab-diagnostics.jpg",
    },
    {
      num: 5,
      title: "Diagnosis",
      detail: "Verified diagnostic results & clinical treatment orders.",
      accent: "#6D28D9",
      icon: "document",
      image: "/images/medisys/lab-diagnostics.jpg",
    },
    {
      num: 6,
      title: "Pharmacy",
      detail: "e-Prescription dispensing, batch checks & stock sync.",
      accent: "#C2410C",
      icon: "pill",
      image: "/images/medisys/pharmacy-banner.jpg",
    },
    {
      num: 7,
      title: "Ward / Discharge",
      detail: "Inpatient bed allocation, nursing MAR & discharge summary.",
      accent: "#0F766E",
      icon: "bed",
      image: "/images/medisys/inpatient-ward.jpg",
    },
    {
      num: 8,
      title: "Billing & Care",
      detail: "Consolidated bill, LATA claims & scheduled follow-ups.",
      accent: "#1D4ED8",
      icon: "billing",
      image: "/images/medisys/telehealth-care.jpg",
    },
  ] satisfies JourneyStep[],
  sharedItems: [
    { label: "Patient Identity", icon: "user", color: "#1D4ED8" },
    { label: "Clinical Notes", icon: "document", color: "#0369A1" },
    { label: "Orders", icon: "receipt", color: "#0F766E" },
    { label: "Lab Results", icon: "lab", color: "#6D28D9" },
    { label: "Prescriptions", icon: "pill", color: "#C2410C" },
    { label: "Consumables", icon: "inventory", color: "#0F766E" },
    { label: "Live Charges", icon: "wallet", color: "#1D4ED8" },
  ] satisfies SharedDataItem[],
  pathways: [
    {
      id: "opd",
      title: "OPD Pathway",
      shortTitle: "OPD",
      flow: "Registration & queue → consultation → electronic lab orders → e-prescription to pharmacy → consolidated OPD bill and follow-up.",
      icon: "doctor",
      accent: "#1D4ED8",
      image: "/images/medisys/clinical-care.jpg",
      activeSteps: [1, 2, 3, 4, 5, 6, 8],
    },
    {
      id: "ipd",
      title: "IPD Pathway",
      shortTitle: "IPD",
      flow: "Admission from OPD or emergency → bed allocation → doctor & nursing notes → orders & MAR → transfers → discharge summary & final bill.",
      icon: "bed",
      accent: "#0F766E",
      image: "/images/medisys/inpatient-ward.jpg",
      activeSteps: [1, 3, 4, 5, 6, 7, 8],
    },
    {
      id: "emergency",
      title: "Emergency Pathway",
      shortTitle: "Emergency",
      flow: "Rapid registration → triage priority → immediate diagnostics & orders → ICU, theatre or ward escalation with real-time charge capture.",
      icon: "emergency",
      accent: "#BE123C",
      image: "/images/medisys/emergency-bay.jpg",
      activeSteps: [1, 4, 5, 6, 7, 8],
    },
  ] satisfies CarePathway[],
};
