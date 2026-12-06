import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import StatsDesktop from "./desktop";
import StatsTablet from "./tablet";
import StatsMobile from "./mobile";

export default function Stats() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <StatsMobile />;
  if (bp === "tablet") return <StatsTablet />;
  return <StatsDesktop />;
}
