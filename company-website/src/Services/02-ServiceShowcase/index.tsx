import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { ServiceShowcaseProps } from "./data";
import ServiceShowcaseDesktop from "./desktop";
import ServiceShowcaseMobile from "./mobile";

export default function ServiceShowcase({ onNavigate }: ServiceShowcaseProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ServiceShowcaseMobile onNavigate={onNavigate} />;
  return (
    <ServiceShowcaseDesktop
      onNavigate={onNavigate}
      isTablet={bp === "tablet"}
    />
  );
}
