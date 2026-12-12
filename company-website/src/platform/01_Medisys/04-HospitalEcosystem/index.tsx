import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { HospitalEcosystemProps } from "./data";
import HospitalEcosystemDesktop from "./desktop";
import HospitalEcosystemTablet from "./tablet";
import HospitalEcosystemMobile from "./mobile";

export default function HospitalEcosystem({
  onNavigate,
}: HospitalEcosystemProps) {
  const bp = useBreakpoint();
  if (bp === "mobile")
    return <HospitalEcosystemMobile onNavigate={onNavigate} />;
  if (bp === "tablet")
    return <HospitalEcosystemTablet onNavigate={onNavigate} />;
  return <HospitalEcosystemDesktop onNavigate={onNavigate} />;
}
