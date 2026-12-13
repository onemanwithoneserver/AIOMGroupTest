import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import EcosystemDesktop from "./desktop";
import EcosystemMobile from "./mobile";
import EcosystemTablet from "./tablet";

const sections = [
  { id: "organnest-ecosystem", label: "Farmers & Consumers", accent: "#0F766E" },
  { id: "organnest-how", label: "How It Works", accent: "#1D4ED8" },
  { id: "organnest-why", label: "Why OrganNest", accent: "#0F766E" },
  { id: "organnest-community", label: "Join OrganNest", accent: "#1D4ED8" },
] as const;

export default function EcosystemSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="OrganNest"
        heroId="organnest-hero"
        endSectionId="organnest-community"
        sections={sections}
        layoutId="organNestQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? <EcosystemMobile /> : bp === "tablet" ? <EcosystemTablet /> : <EcosystemDesktop />}
    </>
  );
}
