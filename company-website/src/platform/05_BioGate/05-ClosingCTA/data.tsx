import type { PageView } from "../../../components/store/useAppStore";

export interface BioGateClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const bioGateClosingData = {
  eyebrow: "Take the Next Step",
  title: "The Future of Airport Biosecurity Starts Here.",
  primaryCta: "Request a Demonstration",
  secondaryCta: "Explore Other Products",
};
