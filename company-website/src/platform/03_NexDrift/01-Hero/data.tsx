import type { PageView } from "../../../components/store/useAppStore";

export interface NexDriftSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface NexDriftStandard {
  title: string;
  detail: string;
}

export const nexDriftHeroData = {
  eyebrow: "ENTERPRISE DRIFT ASSURANCE · NEXDRIFT",
  headlineTop: "Control Change.",
  headlineAccent: "Prevent Deviation.",
  subtitle:
    "Record every system's signed Golden State, detect unauthorized drift on schedule, and turn every configuration change into an approved decision or provable fix.",
  primaryCta: "Book a NexDrift Demo",
  secondaryCta: "See How It Works",
  standards: [
    {
      title: "39 Read-Only Collectors",
      detail: "Linux, Windows & IBM i",
    },
    {
      title: "28 Enterprise Adapters",
      detail: "ITSM, SIEM, Vault & SSO",
    },
    {
      title: "Tamper-Evident Audit",
      detail: "Signed Golden State chain",
    },
  ] satisfies NexDriftStandard[],
};
