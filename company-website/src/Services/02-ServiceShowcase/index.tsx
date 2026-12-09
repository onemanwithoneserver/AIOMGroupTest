import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { ServiceShowcaseProps } from "./data";
import ServiceShowcaseDesktop from "./desktop";
import ServiceShowcaseTablet from "./tablet";
import ServiceShowcaseMobile from "./mobile";

export default function ServiceShowcase({ onNavigate }: ServiceShowcaseProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ServiceShowcaseMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ServiceShowcaseTablet onNavigate={onNavigate} />;
  return <ServiceShowcaseDesktop onNavigate={onNavigate} />;
}
