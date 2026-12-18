import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import InstitutionalOpsDesktop from "./desktop";
import InstitutionalOpsTablet from "./tablet";
import InstitutionalOpsMobile from "./mobile";

export default function InstitutionalOpsSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <InstitutionalOpsMobile />;
  if (bp === "tablet") return <InstitutionalOpsTablet />;
  return <InstitutionalOpsDesktop />;
}
