import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { LeadershipSectionProps } from "./data";
import LeadershipDesktop from "./desktop";
import LeadershipTablet from "./tablet";
import LeadershipMobile from "./mobile";

export default function Leadership({ onNavigate }: LeadershipSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <LeadershipMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <LeadershipTablet onNavigate={onNavigate} />;
  return <LeadershipDesktop onNavigate={onNavigate} />;
}
