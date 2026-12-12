import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import CoreCapabilitiesDesktop from "./desktop";
import CoreCapabilitiesTablet from "./tablet";
import CoreCapabilitiesMobile from "./mobile";

export default function CoreCapabilities() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CoreCapabilitiesMobile />;
  if (bp === "tablet") return <CoreCapabilitiesTablet />;
  return <CoreCapabilitiesDesktop />;
}
