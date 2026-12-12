import type { PageView } from "../../../components/store/useAppStore";

export interface NexDriftClosingProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const nexDriftClosingData = {
  eyebrow: "Take the Next Step",
  title: "Toward Controlled, Audit-Ready Infrastructure.",
  primaryCta: "Book a NexDrift Demo",
  secondaryCta: "Explore Other Products",
};
