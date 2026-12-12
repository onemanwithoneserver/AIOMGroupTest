import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { MedisysSectionProps } from "./data";
import MedisysHeroDesktop from "./desktop";
import MedisysHeroTablet from "./tablet";
import MedisysHeroMobile from "./mobile";

export default function MedisysHero({ onNavigate }: MedisysSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <MedisysHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <MedisysHeroTablet onNavigate={onNavigate} />;
  return <MedisysHeroDesktop onNavigate={onNavigate} />;
}
