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
  image: "/images/hero/leadership-hero-visual.jpg",
  imageAlt:
    "AIOM executive leaders and architects discussing strategy inside a sunlit architectural studio",
  primaryCta: "Partner With AIOM",
  secondaryCta: "Meet Our Team",
  highlights: [
    { value: "15+ Yrs", label: "Executive Leadership" },
    { value: "12+", label: "Core Practice Leads" },
    { value: "3 Hubs", label: "KL · Hyderabad · Kandy" },
  ],
};
