export interface TeamLeaderItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  bio: string;
  theme: "blue" | "green" | "purple";
  avatarBg: string;
  avatarColor: string;
  borderTopColor: string;
  hoverBorderColor: string;
  hoverShadow: string;
  topBeamGradient: string;
  badgeIcon: "star" | "rocket" | "code";
}

export const teamHeader = {
  badge: "OUR TEAM",
  titlePrefix: "The Minds Behind",
  titleHighlight: "AIOM",
  subtitle:
    "Led by industry veterans committed to pushing the boundaries of what enterprise technology can achieve.",
};

export const teamMembers: TeamLeaderItem[] = [
  {
    id: "surendra",
    initials: "SR",
    name: "Surendra Reddy",
    role: "CEO & Founder",
    bio: "15+ years of extensive leadership in enterprise technology, scaling operations, and driving digital transformation across the Southeast Asian market.",
    theme: "blue",
    avatarBg: "rgba(59, 130, 246, 0.1)",
    avatarColor: "#3b82f6",
    borderTopColor: "#3b82f6",
    hoverBorderColor: "rgba(59, 130, 246, 0.5)",
    hoverShadow:
      "0 26px 54px -10px rgba(15, 23, 42, 0.14), 0 0 35px rgba(59, 130, 246, 0.28)",
    topBeamGradient:
      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
    badgeIcon: "star",
  },
  {
    id: "pavan",
    initials: "PKR",
    name: "Pavan Kumar Reddy",
    role: "Director & Co-Founder",
    bio: "Distinguished AI researcher and lead architect with deep expertise in designing scalable, high-availability distributed computing systems.",
    theme: "green",
    avatarBg: "rgba(16, 185, 129, 0.1)",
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
    theme: "purple",
    avatarBg: "rgba(139, 92, 246, 0.1)",
    avatarColor: "#8b5cf6",
    borderTopColor: "#8b5cf6",
    hoverBorderColor: "rgba(139, 92, 246, 0.5)",
    hoverShadow:
      "0 26px 54px -10px rgba(15, 23, 42, 0.14), 0 0 35px rgba(139, 92, 246, 0.28)",
    topBeamGradient:
      "linear-gradient(90deg, #7c3aed, #c084fc, #a855f7, #7c3aed)",
    badgeIcon: "code",
  },
];
