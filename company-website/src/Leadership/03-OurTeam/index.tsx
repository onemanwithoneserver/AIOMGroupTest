import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { OurTeamSectionProps } from "./data";
import OurTeamDesktop from "./desktop";
import OurTeamTablet from "./tablet";
import OurTeamMobile from "./mobile";

export default function OurTeam({ onNavigate }: OurTeamSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <OurTeamMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <OurTeamTablet onNavigate={onNavigate} />;
  return <OurTeamDesktop onNavigate={onNavigate} />;
}
