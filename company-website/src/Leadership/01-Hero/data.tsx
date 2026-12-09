import type { PageView } from "../../components/store/useAppStore";

export interface LeadershipHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const leadershipHeroData = {
  badge: "AIOM LEADERSHIP & TEAM",
  headlineLead: "The People Driving",
  headlineAccent: "AIOM Forward",
  introPrimary:
    "Behind every enterprise platform, hospital ecosystem, and sovereign cloud deployment is a leadership group and engineering team committed to craft, clarity, and long-term partnership.",
  introSecondary:
    "Operating across Kuala Lumpur, Hyderabad, and Kandy, our founders, architects, and product specialists work directly with client teams from strategy through production.",
  image: "/images/about/about-hero-team.png",
  imageAlt:
    "AIOM leadership and engineering teams collaborating in a modern sunlit workspace",
  motto: "People-First Engineering Across Every Hub",
  primaryCta: "Partner With AIOM",
  secondaryCta: "Meet Our Team",
};

export const leadershipHeroJumpLinks = [
  { label: "Our Leadership", href: "#our-leadership" },
  { label: "Our Team", href: "#our-team" },
  { label: "Work With Us", href: "#leadership-cta" },
];
