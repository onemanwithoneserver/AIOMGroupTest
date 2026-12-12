import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import IntelligenceGovernanceDesktop from "./desktop";
import IntelligenceGovernanceTablet from "./tablet";
import IntelligenceGovernanceMobile from "./mobile";

export default function IntelligenceGovernance() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <IntelligenceGovernanceMobile />;
  if (bp === "tablet") return <IntelligenceGovernanceTablet />;
  return <IntelligenceGovernanceDesktop />;
}
