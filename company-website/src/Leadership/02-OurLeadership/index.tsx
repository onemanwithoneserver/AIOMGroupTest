import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { LeadershipSectionProps } from "./data";
import OurLeadershipDesktop from "./desktop";
import OurLeadershipTablet from "./tablet";
import OurLeadershipMobile from "./mobile";

export default function OurLeadership({ onNavigate }: LeadershipSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") {
    return <OurLeadershipMobile onNavigate={onNavigate} />;
  }
  if (bp === "tablet") {
    return <OurLeadershipTablet onNavigate={onNavigate} />;
  }
  return <OurLeadershipDesktop onNavigate={onNavigate} />;
}
