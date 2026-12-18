import type { EmplOSIconKey } from "../shared";

export interface WorkforceModule {
  num: string;
  title: string;
  desc: string;
  icon: EmplOSIconKey;
  accent: string;
  group: "core" | "growth";
}

export const workforceSuiteData = {
  eyebrow: "ONE PLATFORM · COMPLETE WORKFORCE MANAGEMENT",
  titleLead: "Ten Integrated Modules for",
  titleAccent: "Every People Process",
  modules: [
    {
      num: "01",
      title: "Employee Lifecycle Management",
      desc: "Manage the complete employee journey, from recruitment and onboarding to separation and exit management. Maintain centralized employee profiles, documents, employment history and organizational records.",
      icon: "groups",
      accent: "#1D4ED8",
      group: "core",
    },
    {
      num: "02",
      title: "Recruitment & Talent Acquisition",
      desc: "Streamline job postings, candidate applications, interview scheduling, selection processes, offer management and onboarding workflows.",
      icon: "recruit",
      accent: "#0F766E",
      group: "core",
    },
    {
      num: "03",
      title: "Attendance & Leave Management",
      desc: "Simplify workforce attendance, shift scheduling, leave applications, holiday calendars, overtime tracking and attendance reporting.",
      icon: "attendance",
      accent: "#0369A1",
      group: "core",
    },
    {
      num: "04",
      title: "Payroll Management",
      desc: "Automate salary processing, allowances, deductions, bonuses, payslips, payroll approvals and country-specific payroll configurations.",
      icon: "payroll",
      accent: "#6D28D9",
      group: "core",
    },
    {
      num: "05",
      title: "Expense & Claims Management",
      desc: "Manage employee reimbursements, travel expenses, business claims, approval workflows, supporting documents and payment tracking.",
      icon: "expense",
      accent: "#C2410C",
      group: "core",
    },
    {
      num: "06",
      title: "Financial Overview",
      desc: "Gain a consolidated financial view of organizational expenditure by bringing together payroll, employee claims, company expenses and statutory payments. Support Malaysia and India year-end financial reporting and tax preparation.",
      icon: "finance",
      accent: "#1D4ED8",
      group: "growth",
    },
    {
      num: "07",
      title: "Performance & Appraisal Management",
      desc: "Monitor employee performance through KPIs, objectives, periodic evaluations, feedback, appraisals and performance reports.",
      icon: "performance",
      accent: "#0F766E",
      group: "growth",
    },
    {
      num: "08",
      title: "Learning & Development",
      desc: "Manage employee training, skill development, certification records, learning programs and professional development activities.",
      icon: "learning",
      accent: "#0369A1",
      group: "growth",
    },
    {
      num: "09",
      title: "Asset & Resource Management",
      desc: "Track employee-assigned assets, equipment allocation, asset movements, returns and resource utilization.",
      icon: "assets",
      accent: "#6D28D9",
      group: "growth",
    },
    {
      num: "10",
      title: "Reports & Business Intelligence",
      desc: "Transform workforce data into actionable insights through dashboards, analytics, organizational reports and management information systems.",
      icon: "reports",
      accent: "#BE123C",
      group: "growth",
    },
  ] satisfies WorkforceModule[],
};
