import type { PageView } from "../../../components/store/useAppStore";
import type { MedisysIconKey } from "../shared";

export interface HospitalEcosystemProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface HubModule {
  id: string;
  num: string;
  title: string;
  detail: string;
  icon: MedisysIconKey;
  accent: string;
  side: "left" | "right";
}

export interface CoordinatedStage {
  num: string;
  title: string;
  detail: string;
  icon: MedisysIconKey;
  color: string;
}

export interface EcosystemProduct {
  id: string;
  name: string;
  role: string;
  description: string;
  tags: string[];
  color: string;
  icon: MedisysIconKey;
  image: string;
  featured?: boolean;
}

export const hospitalHubData = {
  eyebrow: "MEDISYS™ ARCHITECTURE",
  titleLead: "One Connected",
  titleAccent: "Hospital Platform",
  subtitle:
    "Ten core hospital modules anchored to a unified patient record, interoperable across the PulseNeX suite.",
  hubImage: "/images/medisys/hospital-hub.jpg",
  leftModules: [
    {
      id: "reg",
      num: "01",
      title: "Patient Registration & Master Records",
      detail: "Centralized UHID patient records with duplicate prevention.",
      icon: "personAdd",
      accent: "#1D4ED8",
      side: "left",
    },
    {
      id: "opd",
      num: "02",
      title: "OPD & Appointment Management",
      detail: "Smart scheduling, live token queues and outpatient flow.",
      icon: "calendar",
      accent: "#0369A1",
      side: "left",
    },
    {
      id: "er",
      num: "03",
      title: "Emergency & Triage",
      detail: "Rapid emergency intake, triage prioritization and bed escalation.",
      icon: "emergency",
      accent: "#BE123C",
      side: "left",
    },
    {
      id: "ipd",
      num: "04",
      title: "Inpatient: Admission, Transfer & Discharge",
      detail: "Complete ward, bed allocation, nursing MAR and discharge workflows.",
      icon: "bed",
      accent: "#0F766E",
      side: "left",
    },
    {
      id: "clin",
      num: "05",
      title: "Doctor & Nursing Workflows",
      detail: "Streamlined clinical charting, orders and multidisciplinary collaboration.",
      icon: "doctor",
      accent: "#1D4ED8",
      side: "left",
    },
  ] satisfies HubModule[],
  rightModules: [
    {
      id: "lab",
      num: "06",
      title: "Laboratory & Diagnostics",
      detail: "Electronic test orders, barcode tracking and analyzer integration.",
      icon: "lab",
      accent: "#0369A1",
      side: "right",
    },
    {
      id: "pharm",
      num: "07",
      title: "Pharmacy & Inventory",
      detail: "e-Rx dispensing, batch/expiry control and automated stock sync.",
      icon: "pill",
      accent: "#C2410C",
      side: "right",
    },
    {
      id: "bill",
      num: "08",
      title: "Billing, Payments & Finance",
      detail: "Accurate order-to-bill capture, LATA claims and financial ledgers.",
      icon: "billing",
      accent: "#6D28D9",
      side: "right",
    },
    {
      id: "ot",
      num: "09",
      title: "Operation Theatre Management",
      detail: "Theatre scheduling, surgical checklists and consumable tracking.",
      icon: "ot",
      accent: "#BE123C",
      side: "right",
    },
    {
      id: "rep",
      num: "10",
      title: "Reports, Dashboards & Admin",
      detail: "Real-time hospital KPIs, role governance and multi-site control.",
      icon: "reports",
      accent: "#0F766E",
      side: "right",
    },
  ] satisfies HubModule[],
};

export const coordinatedWorkflowsData = {
  stages: [
    {
      num: "01",
      title: "Registration",
      detail: "Streamlined onboarding & unified UHID.",
      icon: "personAdd",
      color: "#1D4ED8",
    },
    {
      num: "02",
      title: "Consultation",
      detail: "Connected doctor & nursing charting.",
      icon: "calendar",
      color: "#0369A1",
    },
    {
      num: "03",
      title: "Diagnostics",
      detail: "Tracked lab & radiology turnaround.",
      icon: "lab",
      color: "#0F766E",
    },
    {
      num: "04",
      title: "Pharmacy",
      detail: "Safe e-Rx dispensing & batch checks.",
      icon: "pill",
      color: "#C2410C",
    },
    {
      num: "05",
      title: "Billing",
      detail: "Real-time charge capture & claims.",
      icon: "billing",
      color: "#6D28D9",
    },
    {
      num: "06",
      title: "Analytics",
      detail: "Live KPIs & continuous improvement.",
      icon: "trending",
      color: "#0F766E",
    },
  ] satisfies CoordinatedStage[],
};

export const pulseNexVisionData = {
  eyebrow: "PULSENEX HEALTHCARE ECOSYSTEM",
  products: [
    {
      id: "clinicpro",
      name: "CLINICPRO",
      role: "Clinic Operations",
      description: "Streamlined outpatient workflows for modern clinics and polyclinics.",
      tags: ["Appointments", "EMR", "Billing"],
      color: "#0F766E",
      icon: "calendar",
      image: "/images/medisys/clinical-care.jpg",
    },
    {
      id: "medisys",
      name: "MEDISYS™",
      role: "Hospital Operations",
      description: "Integrated multi-department inpatient and hospital management core.",
      tags: ["Registration", "EMR", "IPD / OT"],
      color: "#1D4ED8",
      icon: "hospital",
      image: "/images/medisys/hospital-hub.jpg",
      featured: true,
    },
    {
      id: "lata",
      name: "LATA",
      role: "Insurance Integration",
      description: "Seamless payer eligibility, pre-auth and claim workflows built in.",
      tags: ["Eligibility", "Pre-Auth", "Claims"],
      color: "#C2410C",
      icon: "shield",
      image: "/images/products/lata-connect.png",
    },
    {
      id: "easydoc",
      name: "EASYDOC",
      role: "Patient Digital Front Door",
      description: "Connects patients with doctors, video consults and home care.",
      tags: ["Booking", "Telehealth", "Follow-up"],
      color: "#6D28D9",
      icon: "groups",
      image: "/images/medisys/telehealth-care.jpg",
    },
  ] satisfies EcosystemProduct[],
  foundationPillars: ["Integrated Products", "Shared Data", "Connected Workflows"],
};
