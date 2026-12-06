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
    frontIconGradient: "linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%)",
    frontIconHoverGradient: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
    iconGlow: "rgba(20, 184, 166, 0.45)",
    backGradient:
      "linear-gradient(145deg, #0f766e 0%, #0d9488 45%, #06b6d4 100%)",
  },
  {
    id: "enterprise",
    title: "Enterprise",
    desc: "Driving end-to-end digital transformation, robotic process automation, and core system modernization for large corporations.",
    icon: "building",
    frontIconGradient: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)",
    frontIconHoverGradient: "linear-gradient(135deg, #38bdf8 0%, #1d4ed8 100%)",
    iconGlow: "rgba(37, 99, 235, 0.45)",
    backGradient:
      "linear-gradient(145deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)",
  },
  {
    id: "government",
    title: "Government",
    desc: "Architecting highly secure e-Government portals, smart city infrastructure, and citizen-centric public service applications.",
    icon: "government",
    frontIconGradient: "linear-gradient(135deg, #c084fc 0%, #7e22ce 100%)",
    frontIconHoverGradient: "linear-gradient(135deg, #a78bfa 0%, #6d28d9 100%)",
    iconGlow: "rgba(139, 92, 246, 0.45)",
    backGradient:
      "linear-gradient(145deg, #581c87 0%, #7c3aed 50%, #8b5cf6 100%)",
  },
  {
    id: "finance",
    title: "Finance & Fintech",
    desc: "Building resilient payment gateways, core banking integrations, algorithmic trading modules, and strict compliance systems.",
    icon: "chart",
    frontIconGradient: "linear-gradient(135deg, #fde047 0%, #ca8a04 100%)",
    frontIconHoverGradient: "linear-gradient(135deg, #facc15 0%, #b45309 100%)",
    iconGlow: "rgba(234, 179, 8, 0.45)",
    backGradient:
      "linear-gradient(145deg, #78350f 0%, #b45309 50%, #d97706 100%)",
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    desc: "Creating scalable omnichannel platforms, predictive inventory management, and hyper-personalized consumer shopping experiences.",
    icon: "cart",
    frontIconGradient: "linear-gradient(135deg, #fb923c 0%, #ea580c 100%)",
    frontIconHoverGradient: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)",
    iconGlow: "rgba(249, 115, 22, 0.45)",
    backGradient:
      "linear-gradient(145deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)",
  },
  {
    id: "education",
    title: "Education & EdTech",
    desc: "Developing immersive Learning Management Systems (LMS), virtual classrooms, and comprehensive digital campus management tools.",
    icon: "education",
    frontIconGradient: "linear-gradient(135deg, #22d3ee 0%, #0891b2 100%)",
    frontIconHoverGradient: "linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)",
    iconGlow: "rgba(6, 182, 212, 0.45)",
    backGradient:
      "linear-gradient(145deg, #164e63 0%, #0891b2 50%, #06b6d4 100%)",
  },
];
