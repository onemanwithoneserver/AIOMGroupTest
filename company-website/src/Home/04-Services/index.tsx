import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { ServicesSectionProps } from "./data";
import ServicesDesktop from "./desktop";
import ServicesTablet from "./tablet";
import ServicesMobile from "./mobile";

export default function Services({ onNavigate }: ServicesSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ServicesMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ServicesTablet onNavigate={onNavigate} />;
  return <ServicesDesktop onNavigate={onNavigate} />;
}
