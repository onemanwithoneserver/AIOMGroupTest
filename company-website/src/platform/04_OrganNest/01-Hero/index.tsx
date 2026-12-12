import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { OrganNestSectionProps } from "./data";
import OrganNestHeroDesktop from "./desktop";
import OrganNestHeroMobile from "./mobile";
import OrganNestHeroTablet from "./tablet";

export default function OrganNestHeroSection({
  onNavigate,
}: OrganNestSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <OrganNestHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <OrganNestHeroTablet onNavigate={onNavigate} />;
  return <OrganNestHeroDesktop onNavigate={onNavigate} />;
}
