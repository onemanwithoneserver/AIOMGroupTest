import type { PageView } from "../../../components/store/useAppStore";

export interface CampusXClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const campusXClosingData = {
  eyebrow: "Take the Next Step",
  title: "Ready to Transform Your Digital Campus?",
  primaryCta: "Book a Campus-X Demo",
  secondaryCta: "Explore Other Products",
};
