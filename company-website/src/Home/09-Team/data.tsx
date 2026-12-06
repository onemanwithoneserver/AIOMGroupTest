import {
  leadershipTeam,
  type LeaderProfile,
} from "../../components/data/siteData";

export const teamHeader = {
  badge: "OUR TEAM",
  titlePrefix: "The Minds Behind ",
  titleHighlight: "AIOM",
  subtitle:
    "Led by industry veterans committed to pushing the boundaries of what enterprise technology can achieve.",
};

export const leaderCardStyles: Record<
  LeaderProfile["accent"],
  { avatarBg: string; pillBg: string; pillText: string }
> = {
  blue: {
    avatarBg: "linear-gradient(135deg, #1D4ED8 0%, #0E7490 100%)",
    pillBg: "#EEF2FF",
    pillText: "#1D4ED8",
  },
  emerald: {
    avatarBg: "linear-gradient(135deg, #047857 0%, #0F766E 100%)",
    pillBg: "#ECFDF5",
    pillText: "#047857",
  },
  purple: {
    avatarBg: "linear-gradient(135deg, #0E7490 0%, #1D4ED8 100%)",
    pillBg: "#ECFEFF",
    pillText: "#0E7490",
  },
};

export { leadershipTeam, type LeaderProfile };
