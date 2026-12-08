import type { Icon3DName } from "../../components/ui/Icon3D";

export const industriesHeader = {
  badge: "Industries Served",
  headlineLead: "Powering",
  headlineAccent: "Every Sector",
  subtitle:
    "Delivering deep domain expertise and purpose-built solutions across the industries that matter most to the global economy.",
};

export interface ExactIndustryCard {
  id: string;
  title: string;
  desc: string;
  icon: Icon3DName;
  frontIconGradient: string;
  frontIconHoverGradient: string;
  iconGlow: string;
  backGradient: string;
}

export const exactIndustries: ExactIndustryCard[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    desc: "Empowering hospitals, specialty clinics, laboratories, and telehealth providers with integrated, compliant care platforms.",
    icon: "heart",
    frontIconGradient: "#0D9488",
    frontIconHoverGradient: "#0F766E",
    iconGlow: "transparent",
    backGradient: "#0F766E",
  },
  {
    id: "enterprise",
    title: "Enterprise",
    desc: "Driving end-to-end digital transformation, robotic process automation, and core system modernization for large corporations.",
    icon: "building",
    frontIconGradient: "#2563EB",
    frontIconHoverGradient: "#1D4ED8",
    iconGlow: "transparent",
    backGradient: "#1D4ED8",
  },
  {
    id: "government",
    title: "Government",
    desc: "Architecting highly secure e-Government portals, smart city infrastructure, and citizen-centric public service applications.",
    icon: "government",
    frontIconGradient: "#7C3AED",
    frontIconHoverGradient: "#6D28D9",
    iconGlow: "transparent",
    backGradient: "#6D28D9",
  },
  {
    id: "finance",
    title: "Finance & Fintech",
    desc: "Building resilient payment gateways, core banking integrations, algorithmic trading modules, and strict compliance systems.",
    icon: "chart",
    frontIconGradient: "#D97706",
    frontIconHoverGradient: "#B45309",
    iconGlow: "transparent",
    backGradient: "#B45309",
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    desc: "Creating scalable omnichannel platforms, predictive inventory management, and hyper-personalized consumer shopping experiences.",
    icon: "cart",
    frontIconGradient: "#EA580C",
    frontIconHoverGradient: "#C2410C",
    iconGlow: "transparent",
    backGradient: "#C2410C",
  },
  {
    id: "education",
    title: "Education & EdTech",
    desc: "Developing immersive Learning Management Systems (LMS), virtual classrooms, and comprehensive digital campus management tools.",
    icon: "education",
    frontIconGradient: "#0891B2",
    frontIconHoverGradient: "#0E7490",
    iconGlow: "transparent",
    backGradient: "#0E7490",
  },
];
