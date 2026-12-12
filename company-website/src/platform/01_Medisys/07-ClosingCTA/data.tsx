import type { PageView } from "../../../components/store/useAppStore";

export interface MedisysClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const medisysClosingData = {
  eyebrow: "Take the Next Step",
  title: "Toward Transforming Your Hospital Operations.",
  primaryCta: "Book a MEDiSYS Demo",
  secondaryCta: "Explore Other Products",
};
