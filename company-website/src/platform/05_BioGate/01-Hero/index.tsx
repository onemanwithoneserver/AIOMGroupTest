import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { BioGateSectionProps } from "./data";
import BioGateHeroDesktop from "./desktop";
import BioGateHeroMobile from "./mobile";
import BioGateHeroTablet from "./tablet";

export default function BioGateHeroSection({
  onNavigate,
}: BioGateSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <BioGateHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <BioGateHeroTablet onNavigate={onNavigate} />;
  return <BioGateHeroDesktop onNavigate={onNavigate} />;
}
