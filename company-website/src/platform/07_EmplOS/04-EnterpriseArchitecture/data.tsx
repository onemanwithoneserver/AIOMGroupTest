import type { EmplOSIconKey } from "../shared";

export interface ArchitectureSpec {
  title: string;
  icon: EmplOSIconKey;
  accent: string;
}

export const enterpriseArchitectureData = {
  eyebrow: "ENTERPRISE-READY TECHNOLOGY & IMPACT",
  titleLead: "One Workforce Platform.",
  titleAccent: "One Connected Organization.",
  techSpecs: [
    { title: "Multi-company and multi-entity architecture", icon: "business", accent: "#1D4ED8" },
    { title: "Role-Based Access Control (RBAC)", icon: "security", accent: "#0F766E" },
    { title: "Centralized employee & organizational data", icon: "groups", accent: "#0369A1" },
    { title: "Configurable approval workflows", icon: "hub", accent: "#6D28D9" },
    { title: "API-driven enterprise integrations", icon: "cloud", accent: "#C2410C" },
    { title: "Audit trails and activity monitoring", icon: "verified", accent: "#BE123C" },
    { title: "Secure digital document management", icon: "expense", accent: "#1D4ED8" },
    { title: "Responsive web-based access", icon: "assets", accent: "#0F766E" },
    { title: "Scalable cloud deployment architecture", icon: "globe", accent: "#0369A1" },
    { title: "Extensible AI and automation capabilities", icon: "ai", accent: "#6D28D9" },
  ] satisfies ArchitectureSpec[],
  audiences: [
    "Small and Medium Enterprises (SMEs)",
    "Large enterprises and corporate groups",
    "IT and technology companies",
    "Healthcare organizations",
    "Manufacturing and industrial businesses",
    "Professional services organizations",
    "Multi-country and distributed organizations",
  ],
  whyStatement:
    "EmplOS unifies HR, attendance, payroll, expenses, and employee administration into one digital ecosystem — reducing fragmented workflows and enabling data-driven workforce decisions.",
  brandLine: "EmplOS™ by AIOM Group — Transforming Business Through Intelligent Operating Models.",
};
