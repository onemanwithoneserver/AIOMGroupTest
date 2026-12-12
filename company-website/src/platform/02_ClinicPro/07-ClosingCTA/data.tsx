import type { PageView } from "../../../components/store/useAppStore";

export interface ClinicProClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const clinicProClosingData = {
  eyebrow: "Take the Next Step",
  title: "Toward Smarter, Connected Clinic Operations.",
  primaryCta: "Book a ClinicPro Demo",
  secondaryCta: "Explore Other Products",
};
