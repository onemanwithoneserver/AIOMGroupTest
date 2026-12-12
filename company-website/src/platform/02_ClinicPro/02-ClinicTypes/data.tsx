import type { ClinicProIconKey } from "../shared";

export interface ClinicSpecialty {
  id: "gp" | "dental" | "wellness";
  name: string;
  tagline: string;
  summary: string;
  accent: string;
  icon: ClinicProIconKey;
  features: string[];
}

export interface ClinicChallenge {
  title: string;
  detail: string;
  icon: ClinicProIconKey;
  accent: string;
}

export const clinicTypesData = {
  eyebrow: "BUILT FOR GP, DENTAL & WELLNESS",
  titleLead: "One Platform for",
  titleAccent: "Every Clinic Type",
  subtitle:
    "A single patient record, standardised workflows, and consolidated reporting — configurable from a single clinic to a multi-branch group.",
  specialties: [
    {
      id: "gp",
      name: "GP Clinics",
      tagline: "Primary Care & Outpatient",
      summary:
        "Consultations, prescriptions, lab requests, medical certificates, and referrals in one streamlined visit flow.",
      accent: "#1D4ED8",
      icon: "doctor",
      features: [
        "Registration and medical history",
        "Appointments and walk-ins",
        "Consultation and documentation",
        "Prescriptions and medication",
        "Lab requests and results",
        "Billing and payments",
        "Medical certificates & referrals",
        "Patient follow-ups",
        "Retail, supplements & pharmacy",
      ],
    },
    {
      id: "dental",
      name: "Dental Clinics",
      tagline: "Odontogram & Lab Tracking",
      summary:
        "Tooth charting, multi-visit treatment plans, packages, materials inventory, and external dental lab coordination.",
      accent: "#0F766E",
      icon: "dental",
      features: [
        "Registration and treatment planning",
        "Tooth charting and odontogram",
        "Procedures and treatment history",
        "Packages and session tracking",
        "Dental billing, materials & inventory",
        "Dental lab: crown & bridge orders",
        "Aligners, dentures & appliances",
        "Lab quotations, delivery & payments",
        "Recall and follow-ups",
      ],
    },
    {
      id: "wellness",
      name: "Wellness Clinics",
      tagline: "Programmes & Memberships",
      summary:
        "Health assessments, preventive care programmes, memberships, supplements, and longitudinal patient progress tracking.",
      accent: "#16A34A",
      icon: "wellness",
      features: [
        "Consultations & health assessments",
        "Preventive care programmes",
        "Wellness packages",
        "Supplement management",
        "Treatment and therapy sessions",
        "Appointment scheduling",
        "Patient progress tracking",
        "Follow-up management",
        "Billing and memberships",
      ],
    },
  ] satisfies ClinicSpecialty[],
  challenges: [
    {
      title: "Fragmented systems",
      detail: "Patient records disconnected across branches and services.",
      icon: "hub",
      accent: "#1D4ED8",
    },
    {
      title: "Manual workload",
      detail: "Repetitive documentation, paperwork and manual reporting.",
      icon: "document",
      accent: "#0F766E",
    },
    {
      title: "Queue and follow-up gaps",
      detail: "Inefficient queues and weak treatment continuity.",
      icon: "bell",
      accent: "#16A34A",
    },
    {
      title: "Billing and stock",
      detail: "Complex reconciliation and poor medicine stock visibility.",
      icon: "billing",
      accent: "#1D4ED8",
    },
    {
      title: "Outsourced work",
      detail: "Hard to track dental procedures, lab orders and partners.",
      icon: "sync",
      accent: "#0F766E",
    },
    {
      title: "Limited visibility",
      detail: "No real-time branch intelligence, and little AI in daily admin.",
      icon: "reports",
      accent: "#16A34A",
    },
  ] satisfies ClinicChallenge[],
};
