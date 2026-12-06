import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import ValuesAdvantageDesktop from "./desktop";
import ValuesAdvantageTablet from "./tablet";
import ValuesAdvantageMobile from "./mobile";

export default function ValuesAdvantage() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ValuesAdvantageMobile />;
  if (bp === "tablet") return <ValuesAdvantageTablet />;
  return <ValuesAdvantageDesktop />;
}
