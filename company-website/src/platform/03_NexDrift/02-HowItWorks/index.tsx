import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import HowItWorksDesktop from "./desktop";
import HowItWorksMobile from "./mobile";
import HowItWorksTablet from "./tablet";

const sections = [
  { id: "nexdrift-how", label: "How It Works", accent: "#1D4ED8" },
  { id: "nexdrift-estate", label: "Estate & Modules", accent: "#0F766E" },
  { id: "nexdrift-goldenstate", label: "Golden State & AI", accent: "#1D4ED8" },
  { id: "nexdrift-security", label: "Security & Automation", accent: "#0F766E" },
  { id: "nexdrift-trust", label: "Trust & Rollout", accent: "#1D4ED8" },
] as const;

export default function HowItWorksSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="NexDrift"
        heroId="nexdrift-hero"
        endSectionId="nexdrift-trust"
        sections={sections}
        layoutId="nexdriftQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? <HowItWorksMobile /> : bp === "tablet" ? <HowItWorksTablet /> : <HowItWorksDesktop />}
    </>
  );
}
