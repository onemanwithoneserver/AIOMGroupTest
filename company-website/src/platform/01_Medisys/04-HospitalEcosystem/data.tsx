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
  side: "left" | "right";
}

export interface CoordinatedStage {
  num: string;
  title: string;
  detail: string;
  icon: MedisysIconKey;
  color: string;
  softBg: string;
  borderColor: string;
  elevation: number;
}

export interface EcosystemProduct {
  id: string;
  name: string;
  role: string;
  description: string;
  tags: string[];
  color: string;
  softBg: string;
  borderColor: string;
  icon: MedisysIconKey;
  image: string;
  featured?: boolean;
}

export const hospitalHubData = {
  eyebrow: "MEDISYS PLATFORM",
  titleLead: "One Connected",
  titleAccent: "Hospital Platform",
  subtitle: "Unified patient records. Seamless workflows. Better care outcomes.",
  hubImage: "/images/medisys/hospital-hub.jpg",
  leftModules: [
    {
      id: "reg",
      num: "01",
      title: "Patient Registration & Master Records",
      detail: "Centralized patient information with reduced duplicate records.",
      icon: "personAdd",
      side: "left",
    },
    {
      id: "opd",
      num: "02",
      title: "OPD & Appointment Management",
      detail: "Efficient scheduling, queue management and patient flow.",
      icon: "calendar",
      side: "left",
    },
    {
      id: "er",
      num: "03",
      title: "Emergency & Triage",
      detail: "Fast and structured emergency care with triage and tracking.",
      icon: "emergency",
      side: "left",
    },
    {
      id: "ipd",
      num: "04",
      title: "Inpatient: Admission, Transfer, Discharge",
      detail: "Complete inpatient management with bed, ward and discharge workflows.",
      icon: "bed",
      side: "left",
    },
    {
      id: "clin",
      num: "05",
      title: "Doctor & Nursing Workflows",
      detail: "Streamlined clinical workflows and better care-team collaboration.",
      icon: "doctor",
      side: "left",
    },
  ] satisfies HubModule[],
  rightModules: [
    {
      id: "lab",
      num: "06",
      title: "Laboratory & Diagnostics",
      detail: "Test ordering, sample tracking, result management and integration.",
      icon: "lab",
      side: "right",
    },
    {
      id: "pharm",
      num: "07",
      title: "Pharmacy & Inventory",
      detail: "Medication management, stock control and safe dispensing.",
      icon: "pill",
      side: "right",
    },
    {
      id: "bill",
      num: "08",
      title: "Billing, Payments & Financial Reporting",
      detail: "Accurate billing, claim management and comprehensive financial reports.",
      icon: "billing",
      side: "right",
    },
    {
      id: "ot",
      num: "09",
      title: "Operation Theatre Management",
      detail: "Scheduling, resource planning and real-time operation tracking.",
      icon: "ot",
      side: "right",
    },
    {
      id: "rep",
      num: "10",
      title: "Reports, Dashboards & Administration",
      detail: "Real-time insights, KPI monitoring and centralized administration.",
      icon: "reports",
      side: "right",
    },
  ] satisfies HubModule[],
};

export const coordinatedWorkflowsData = {
  eyebrow: "MEDISYS™ PLATFORM",
  titleLead: "Coordinated",
  titleAccent: "Hospital Workflows",
  subtitle:
    "One patient record follows the patient across care settings — reducing duplicate data entry and improving operational visibility.",
  stages: [
    {
      num: "01",
      title: "Registration",
      detail: "Streamline patient registration, improve data quality, and reduce duplicate records.",
      icon: "personAdd",
      color: "#0B1E47",
      softBg: "#EFF5FF",
      borderColor: "#CFE0F8",
      elevation: 0,
    },
    {
      num: "02",
      title: "Consultation",
      detail: "Coordinate clinical workflows and improve care-team efficiency.",
      icon: "calendar",
      color: "#0070D2",
      softBg: "#EEF6FF",
      borderColor: "#C8E0FA",
      elevation: 18,
    },
    {
      num: "03",
      title: "Diagnostics",
      detail: "Coordinate diagnostic services and monitor turnaround times.",
      icon: "lab",
      color: "#0D7A7E",
      softBg: "#EAF8F7",
      borderColor: "#BFE8E4",
      elevation: 36,
    },
    {
      num: "04",
      title: "Pharmacy / Treatment",
      detail: "Improve medication workflows, enhance safety, and optimize utilization.",
      icon: "pill",
      color: "#EA6B1F",
      softBg: "#FFF5EB",
      borderColor: "#FAD5B4",
      elevation: 54,
    },
    {
      num: "05",
      title: "Billing",
      detail: "Improve billing accuracy, revenue-cycle efficiency, and collections.",
      icon: "billing",
      color: "#F05A28",
      softBg: "#FFF3EE",
      borderColor: "#FCCBB9",
      elevation: 72,
    },
    {
      num: "06",
      title: "Continuous Improvement",
      detail: "Monitor KPIs, address performance gaps, and sustain operational improvements.",
      icon: "trending",
      color: "#F59E0B",
      softBg: "#FFFBEB",
      borderColor: "#FDE3A7",
      elevation: 90,
    },
  ] satisfies CoordinatedStage[],
  outcomes: [
    {
      title: "Reduced duplication",
      detail: "Single, unified patient record",
      icon: "storage" as const,
      color: "#0B1E47",
    },
    {
      title: "Better coordination",
      detail: "Connected care teams",
      icon: "groups" as const,
      color: "#EA6B1F",
    },
    {
      title: "Consistent access",
      detail: "Right information, right time",
      icon: "verified" as const,
      color: "#0B1E47",
    },
    {
      title: "Structured reporting",
      detail: "Real-time insights for better decisions",
      icon: "reports" as const,
      color: "#EA6B1F",
    },
  ],
};

export const pulseNexVisionData = {
  eyebrow: "PULSENEX HEALTHCARE ECOSYSTEM",
  titleTop: "FOUR PRODUCTS.",
  titleAccent: "ONE",
  titleBottom: "HEALTHCARE VISION.",
  subtitle:
    "PulseNeX unifies ClinicPro, MEDISYS, LATA, and EasyDoc into a connected digital healthcare ecosystem. Together, they deliver seamless healthcare connectivity, smarter decisions, greater efficiency, and improved patient outcomes.",
  sideNote: "A connected ecosystem across the patient journey — from care to claims.",
  products: [
    {
      id: "clinicpro",
      name: "CLINICPRO",
      role: "Clinic Operations",
      description: "Streamlined outpatient workflows for better patient experiences.",
      tags: ["Appointments", "EMR", "Billing"],
      color: "#0D7A7E",
      softBg: "#EAF8F7",
      borderColor: "#BFE8E4",
      icon: "calendar",
      image: "/images/medisys/clinical-care.jpg",
    },
    {
      id: "medisys",
      name: "MEDISYS",
      role: "Hospital Operations",
      description: "Integrated inpatient and hospital management.",
      tags: ["Registration", "EMR", "Billing"],
      color: "#0070D2",
      softBg: "#EEF6FF",
      borderColor: "#93C5FD",
      icon: "hospital",
      image: "/images/medisys/hospital-hub.jpg",
      featured: true,
    },
    {
      id: "lata",
      name: "LATA",
      role: "Insurance Integration",
      description: "Seamless insurance and payer workflows, built into MEDISYS.",
      tags: ["Eligibility", "Pre-authorisation", "Claims"],
      color: "#EA6B1F",
      softBg: "#FFF5EB",
      borderColor: "#FDBA74",
      icon: "shield",
      image: "/images/products/lata-connect.png",
    },
    {
      id: "easydoc",
      name: "EASYDOC",
      role: "Patient-Centered Healthcare",
      description: "Connects patients with doctors and digital care services.",
      tags: ["Discovery", "Booking", "Follow-up"],
      color: "#7C3AED",
      softBg: "#F5F0FF",
      borderColor: "#D8B4FE",
      icon: "groups",
      image: "/images/medisys/telehealth-care.jpg",
    },
  ] satisfies EcosystemProduct[],
  foundationPillars: ["Integrated Products", "Shared Data", "Connected Workflows"],
};
