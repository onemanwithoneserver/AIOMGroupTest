import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { CertificationsProps } from "./data";
import CertificationsDesktop from "./desktop";
import CertificationsTablet from "./tablet";
import CertificationsMobile from "./mobile";

export default function Certifications({ onNavigate }: CertificationsProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CertificationsMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <CertificationsTablet onNavigate={onNavigate} />;
  return <CertificationsDesktop onNavigate={onNavigate} />;
}
