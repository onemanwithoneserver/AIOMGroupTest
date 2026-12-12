import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import GoldenStateInsightsDesktop from "./desktop";
import GoldenStateInsightsMobile from "./mobile";
import GoldenStateInsightsTablet from "./tablet";

export default function GoldenStateInsightsSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <GoldenStateInsightsMobile />;
  if (bp === "tablet") return <GoldenStateInsightsTablet />;
  return <GoldenStateInsightsDesktop />;
}
