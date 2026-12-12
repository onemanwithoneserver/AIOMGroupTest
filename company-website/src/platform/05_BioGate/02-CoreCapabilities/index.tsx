import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import CoreCapabilitiesDesktop from "./desktop";
import CoreCapabilitiesMobile from "./mobile";
import CoreCapabilitiesTablet from "./tablet";

export default function CoreCapabilitiesSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CoreCapabilitiesMobile />;
  if (bp === "tablet") return <CoreCapabilitiesTablet />;
  return <CoreCapabilitiesDesktop />;
}
