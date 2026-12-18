import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import AiAndGlobalOpsDesktop from "./desktop";
import AiAndGlobalOpsTablet from "./tablet";
import AiAndGlobalOpsMobile from "./mobile";

export default function AiAndGlobalOpsSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <AiAndGlobalOpsMobile />;
  if (bp === "tablet") return <AiAndGlobalOpsTablet />;
  return <AiAndGlobalOpsDesktop />;
}
