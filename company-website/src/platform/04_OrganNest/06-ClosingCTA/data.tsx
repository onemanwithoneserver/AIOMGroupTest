import type { PageView } from "../../../components/store/useAppStore";

export interface OrganNestClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const organNestClosingData = {
  eyebrow: "Take the Next Step",
  title: "Join the Farm-to-Consumer Revolution.",
  primaryCta: "Join as a Farmer",
  secondaryCta: "Explore Other Products",
};
