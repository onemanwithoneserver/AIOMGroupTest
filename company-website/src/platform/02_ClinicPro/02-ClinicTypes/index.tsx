import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import ClinicTypesDesktop from "./desktop";
import ClinicTypesTablet from "./tablet";
import ClinicTypesMobile from "./mobile";

export default function ClinicTypes() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ClinicTypesMobile />;
  if (bp === "tablet") return <ClinicTypesTablet />;
  return <ClinicTypesDesktop />;
}
