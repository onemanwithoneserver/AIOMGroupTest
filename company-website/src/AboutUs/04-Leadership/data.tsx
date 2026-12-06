import type { PageView } from "../../components/store/useAppStore";

export interface LeadershipSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface TeamLeaderItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  bio: string;
  focusAreas: string[];
  theme: "blue" | "green" | "purple";
  avatarBg: string;
  avatarColor: string;
  borderTopColor: string;
  hoverBorderColor: string;
  hoverShadow: string;
  topBeamGradient: string;
  badgeIcon: "crown" | "rocket" | "code" | "pen";
}

export const leadershipHeader = {
  badge: "OUR LEADERSHIP",
  titlePrefix: "The Minds Behind",
  titleHighlight: "AIOM",
  subtitle:
    "Seasoned technology founders, AI architects, and product strategists guiding AIOM's global enterprise and healthcare ecosystem vision.",
};

export const teamMembers: TeamLeaderItem[] = [
  {
    id: "surendra",
    initials: "SR",
    name: "Surendra Reddy",
    role: "CEO & Founder",
    bio: "15+ years of extensive leadership in enterprise technology, scaling operations, and driving digital transformation across the Southeast Asian market.",
    focusAreas: ["Enterprise Strategy", "Global Expansion", "Digital Transformation"],
    theme: "blue",
    avatarBg: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)",
    avatarColor: "#2563EB",
    borderTopColor: "#3b82f6",
    hoverBorderColor: "rgba(59, 130, 246, 0.5)",
    hoverShadow:
      "0 26px 54px -10px rgba(15, 23, 42, 0.14), 0 0 35px rgba(59, 130, 246, 0.28)",
    topBeamGradient:
      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
    badgeIcon: "crown",
  },
  {
    id: "pavan",
    initials: "PKR",
    name: "Pavan Kumar Reddy",
    role: "Director & Co-Founder",
    bio: "Distinguished AI researcher and lead architect with deep expertise in designing scalable, high-availability distributed computing systems.",
    focusAreas: ["AI Architecture", "Distributed Systems", "Cloud Infrastructure"],
    theme: "green",
    avatarBg: "linear-gradient(135deg, #14B8A6 0%, #2563EB 100%)",
    avatarColor: "#10b981",
    borderTopColor: "#10b981",
    hoverBorderColor: "rgba(16, 185, 129, 0.5)",
    hoverShadow:
      "0 26px 54px -10px rgba(15, 23, 42, 0.14), 0 0 35px rgba(16, 185, 129, 0.28)",
    topBeamGradient:
      "linear-gradient(90deg, #059669, #34d399, #10b981, #059669)",
    badgeIcon: "rocket",
  },
  {
    id: "prathyusha",
    initials: "PM",
    name: "Prathyusha Mannuru",
    role: "Head of Product",
    bio: "Former product lead at two unicorn startups. Masterfully drives the strategic platform roadmap, feature integration, and overarching UX strategy.",
    focusAreas: ["Product Roadmap", "PulseNeX Ecosystem", "UX Strategy"],
    theme: "purple",
    avatarBg: "linear-gradient(135deg, #8B5CF6 0%, #4F46E5 100%)",
    avatarColor: "#8b5cf6",
    borderTopColor: "#8b5cf6",
    hoverBorderColor: "rgba(139, 92, 246, 0.5)",
    hoverShadow:
      "0 26px 54px -10px rgba(15, 23, 42, 0.14), 0 0 35px rgba(139, 92, 246, 0.28)",
    topBeamGradient:
      "linear-gradient(90deg, #7c3aed, #c084fc, #a855f7, #7c3aed)",
    badgeIcon: "pen",
  },
];
