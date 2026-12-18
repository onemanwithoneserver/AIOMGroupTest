import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import EnterpriseArchitectureDesktop from "./desktop";
import EnterpriseArchitectureTablet from "./tablet";
import EnterpriseArchitectureMobile from "./mobile";

export default function EnterpriseArchitectureSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <EnterpriseArchitectureMobile />;
  if (bp === "tablet") return <EnterpriseArchitectureTablet />;
  return <EnterpriseArchitectureDesktop />;
}
