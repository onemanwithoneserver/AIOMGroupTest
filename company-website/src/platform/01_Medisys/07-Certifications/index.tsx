import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import MedisysCertificationsDesktop from "./desktop";
import MedisysCertificationsMobile from "./mobile";
import MedisysCertificationsTablet from "./tablet";

export default function MedisysCertifications() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <MedisysCertificationsMobile />;
  if (bp === "tablet") return <MedisysCertificationsTablet />;
  return <MedisysCertificationsDesktop />;
}
