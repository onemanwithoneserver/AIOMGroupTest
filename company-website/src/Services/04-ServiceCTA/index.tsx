import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { ServiceCTAProps } from "./data";
import ServiceCTADesktop from "./desktop";
import ServiceCTATablet from "./tablet";
import ServiceCTAMobile from "./mobile";

export default function ServiceCTA({ onNavigate }: ServiceCTAProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ServiceCTAMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ServiceCTATablet onNavigate={onNavigate} />;
  return <ServiceCTADesktop onNavigate={onNavigate} />;
}
