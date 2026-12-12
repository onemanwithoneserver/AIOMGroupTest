import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import MultiBranchArchitectureDesktop from "./desktop";
import MultiBranchArchitectureTablet from "./tablet";
import MultiBranchArchitectureMobile from "./mobile";

export default function MultiBranchArchitecture() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <MultiBranchArchitectureMobile />;
  if (bp === "tablet") return <MultiBranchArchitectureTablet />;
  return <MultiBranchArchitectureDesktop />;
}
