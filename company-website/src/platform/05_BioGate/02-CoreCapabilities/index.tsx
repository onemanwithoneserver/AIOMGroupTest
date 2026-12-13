import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import CoreCapabilitiesDesktop from "./desktop";
import CoreCapabilitiesMobile from "./mobile";
import CoreCapabilitiesTablet from "./tablet";

const sections = [
  { id: "biogate-capabilities", label: "Core Capabilities", accent: "#1D4ED8" },
  { id: "biogate-modules", label: "8 Command Modules", accent: "#0F766E" },
  { id: "biogate-ecosystem", label: "Connected Airports", accent: "#1D4ED8" },
  { id: "biogate-transform", label: "Transformation", accent: "#0F766E" },
] as const;

export default function CoreCapabilitiesSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="BIOGATE 2035"
        heroId="biogate-hero"
        endSectionId="biogate-transform"
        sections={sections}
        layoutId="bioGateQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? <CoreCapabilitiesMobile /> : bp === "tablet" ? <CoreCapabilitiesTablet /> : <CoreCapabilitiesDesktop />}
    </>
  );
}
