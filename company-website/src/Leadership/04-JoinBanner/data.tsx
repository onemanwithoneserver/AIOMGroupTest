import type { PageView } from "../../components/store/useAppStore";

export interface JoinBannerProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const leadershipCtaBanner = {
  eyebrow: "WORK WITH OUR TEAM",
  title: "Ready to Build With AIOM?",
  primaryLabel: "Contact Our Team", 
  secondaryLabel: "Explore Services",
};
