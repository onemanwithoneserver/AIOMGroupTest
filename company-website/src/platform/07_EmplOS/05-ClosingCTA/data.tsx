import type { PageView } from "../../../components/store/useAppStore";

export interface EmplOSClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const emplOSClosingData = {
  eyebrow: "Take the Next Step",
  title: "Transform Your Enterprise Workforce Operations.",
  primaryCta: "Book an EmplOS™ Demo",
  secondaryCta: "Explore Other Products",
};
