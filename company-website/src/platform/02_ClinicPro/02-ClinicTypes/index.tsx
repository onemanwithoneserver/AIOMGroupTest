import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import ClinicTypesDesktop from "./desktop";
import ClinicTypesTablet from "./tablet";
import ClinicTypesMobile from "./mobile";

const sections = [
  { id: "clinicpro-types", label: "Clinic Types", accent: "#1D4ED8" },
  { id: "clinicpro-capabilities", label: "Capabilities", accent: "#0F766E" },
  { id: "clinicpro-ai", label: "AI Administration", accent: "#0F766E" },
  { id: "clinicpro-multibranch", label: "Multi-Branch", accent: "#1D4ED8" },
  { id: "clinicpro-rollout", label: "Rollout & Advantage", accent: "#0F766E" },
] as const;

export default function ClinicTypes({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="ClinicPro"
        heroId="clinicpro-hero"
        endSectionId="clinicpro-rollout"
        sections={sections}
        layoutId="clinicProQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? <ClinicTypesMobile /> : bp === "tablet" ? <ClinicTypesTablet /> : <ClinicTypesDesktop />}
    </>
  );
}
