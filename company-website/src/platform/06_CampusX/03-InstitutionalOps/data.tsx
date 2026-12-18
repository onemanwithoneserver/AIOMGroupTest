import type { CampusXIconKey } from "../shared";

export interface CampusOpItem {
  title: string;
  desc: string;
  icon: CampusXIconKey;
  accent: string;
}

export interface InstitutionTarget {
  title: string;
  detail: string;
  icon: CampusXIconKey;
  accent: string;
}

export const institutionalOpsData = {
  eyebrow: "INTELLIGENT INSTITUTIONAL OPERATIONS",
  titleLead: "Centralised Control for",
  titleAccent: "Modern Institutions",
  operations: [
    {
      title: "Centralised Dashboard",
      desc: "Monitor admissions, enrolments, attendance, academic performance and institutional activities.",
      icon: "dashboard",
      accent: "#1D4ED8",
    },
    {
      title: "Workflow Automation",
      desc: "Reduce manual processes through automated approvals, notifications and academic workflows.",
      icon: "workflow",
      accent: "#0F766E",
    },
    {
      title: "Data Intelligence",
      desc: "Transform institutional data into actionable insights through analytical dashboards and reports.",
      icon: "insights",
      accent: "#0369A1",
    },
    {
      title: "Role-Based Access",
      desc: "Provide secure access to administrators, management, faculty, students and parents.",
      icon: "rbac",
      accent: "#6D28D9",
    },
    {
      title: "Digital Documentation",
      desc: "Manage student records, academic documents and institutional certificates digitally.",
      icon: "document",
      accent: "#C2410C",
    },
    {
      title: "Scalable Architecture",
      desc: "Support multiple campuses, colleges, departments, programmes and academic structures.",
      icon: "hub",
      accent: "#BE123C",
    },
  ] satisfies CampusOpItem[],
  institutions: [
    {
      title: "Universities & Deemed Universities",
      detail: "Multi-faculty academic administration, research calendars, and unified governance.",
      icon: "school",
      accent: "#1D4ED8",
    },
    {
      title: "Engineering & Technology Colleges",
      detail: "Credit-based courses, lab schedules, internships, and technical recruitment drives.",
      icon: "hub",
      accent: "#0F766E",
    },
    {
      title: "Medical & Healthcare Institutions",
      detail: "Clinical rotations, regulatory documentation, assessments, and student records.",
      icon: "audit",
      accent: "#0369A1",
    },
    {
      title: "Arts & Science Colleges",
      detail: "Streamlined admissions, flexible electives, attendance, and semester exams.",
      icon: "academics",
      accent: "#6D28D9",
    },
    {
      title: "Management & Business Schools",
      detail: "Cohort scheduling, case assessments, corporate placements, and alumni networks.",
      icon: "placement",
      accent: "#C2410C",
    },
    {
      title: "Autonomous & Affiliated Colleges",
      detail: "Configurable grading schemes, transcripts, and accreditation-ready reporting.",
      icon: "alumni",
      accent: "#BE123C",
    },
    {
      title: "Multi-Campus Educational Institutions",
      detail: "Centralised management across campuses, colleges, departments, and programmes.",
      icon: "campus",
      accent: "#1D4ED8",
    },
  ] satisfies InstitutionTarget[],
};
