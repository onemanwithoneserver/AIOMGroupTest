import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import SecurityAutomationDesktop from "./desktop";
import SecurityAutomationMobile from "./mobile";
import SecurityAutomationTablet from "./tablet";

export default function SecurityAutomationSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <SecurityAutomationMobile />;
  if (bp === "tablet") return <SecurityAutomationTablet />;
  return <SecurityAutomationDesktop />;
}
