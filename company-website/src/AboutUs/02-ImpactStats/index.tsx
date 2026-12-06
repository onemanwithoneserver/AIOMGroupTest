import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import ImpactStatsDesktop from "./desktop";
import ImpactStatsTablet from "./tablet";
import ImpactStatsMobile from "./mobile";

export default function ImpactStats() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ImpactStatsMobile />;
  if (bp === "tablet") return <ImpactStatsTablet />;
  return <ImpactStatsDesktop />;
}
