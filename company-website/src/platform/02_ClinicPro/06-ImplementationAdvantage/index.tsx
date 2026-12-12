import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import ImplementationAdvantageDesktop from "./desktop";
import ImplementationAdvantageTablet from "./tablet";
import ImplementationAdvantageMobile from "./mobile";

export default function ImplementationAdvantage() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ImplementationAdvantageMobile />;
  if (bp === "tablet") return <ImplementationAdvantageTablet />;
  return <ImplementationAdvantageDesktop />;
}
