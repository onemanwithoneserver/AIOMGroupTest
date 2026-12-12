import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import CoreCapabilitiesDesktop from "./desktop";
import CoreCapabilitiesMobile from "./mobile";
import CoreCapabilitiesTablet from "./tablet";

export default function CoreCapabilitiesSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CoreCapabilitiesMobile />;
  if (bp === "tablet") return <CoreCapabilitiesTablet />;
  return <CoreCapabilitiesDesktop onNavigate={onNavigate} />;
}
