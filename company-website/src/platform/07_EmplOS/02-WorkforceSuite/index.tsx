import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import WorkforceSuiteDesktop from "./desktop";
import WorkforceSuiteTablet from "./tablet";
import WorkforceSuiteMobile from "./mobile";

const sections = [
  { id: "emplos-suite", label: "10-Module Suite", accent: "#0F766E" },
  { id: "emplos-global", label: "AI & Multi-Country", accent: "#1D4ED8" },
  { id: "emplos-enterprise", label: "Enterprise Ready", accent: "#6D28D9" },
] as const;

export default function WorkforceSuiteSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="EmplOS™"
        heroId="emplos-hero"
        endSectionId="emplos-enterprise"
        sections={sections}
        layoutId="emplOSQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? (
        <WorkforceSuiteMobile />
      ) : bp === "tablet" ? (
        <WorkforceSuiteTablet />
      ) : (
        <WorkforceSuiteDesktop />
      )}
    </>
  );
}
