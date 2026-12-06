import type { Icon3DName } from "../../components/ui/Icon3D";

export interface CompetitiveAdvantageItem {
  number: string;
  title: string;
  desc: string;
  accent: string;
  icon: Icon3DName;
  iconGradient: string;
}

export const valuesAdvantageHeader = {
  badge: "VALUES & COMPETITIVE EDGE",
  headlineLead: "Principles That Power",
  headlineAccent: "Every Engagement",
  valuesIntro:
    "Our engineering culture combines integrity, diversity, and customer-first collaboration with measurable execution across every industry we serve.",
  coreValues: [
    "Quality & Excellence",
    "Integrity & Transparency",
    "Innovation",
    "Customer-Centric Approach",
    "Collaboration & Teamwork",
  ],
};

export const competitiveAdvantages: CompetitiveAdvantageItem[] = [
  {
    number: "01",
    title: "Efficiency",
    desc: "Automating critical workflows with applied AI to reduce overhead, accelerate delivery, and optimize resource allocation.",
    accent: "#1D4ED8",
    icon: "chart",
    iconGradient: "linear-gradient(140deg,#93C5FD 0%,#2563EB 52%,#1E3A8A 100%)",
  },
  {
    number: "02",
    title: "Quality",
    desc: "Tailored software and clinical platforms backed by metrics-driven QA, ITIL/Agile maturity, and dependable uptime.",
    accent: "#0D9488",
    icon: "shield",
    iconGradient: "linear-gradient(140deg,#5EEAD4 0%,#0D9488 52%,#134E4A 100%)",
  },
  {
    number: "03",
    title: "Customer Focus",
    desc: "Long-term partnerships built around personalized support, proactive consulting, and clear business outcomes.",
    accent: "#7C3AED",
    icon: "users",
    iconGradient: "linear-gradient(140deg,#C4B5FD 0%,#7C3AED 52%,#3B0764 100%)",
  },
  {
    number: "04",
    title: "Innovation",
    desc: "Continuous advancement in healthcare interoperability, sovereign cloud, and intelligent automation.",
    accent: "#047857",
    icon: "rocket",
    iconGradient: "linear-gradient(140deg,#6EE7B7 0%,#059669 52%,#064E3B 100%)",
  },
];
