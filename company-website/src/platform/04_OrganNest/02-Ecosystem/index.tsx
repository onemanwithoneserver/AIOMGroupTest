import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import EcosystemDesktop from "./desktop";
import EcosystemMobile from "./mobile";
import EcosystemTablet from "./tablet";

export default function EcosystemSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <EcosystemMobile />;
  if (bp === "tablet") return <EcosystemTablet />;
  return <EcosystemDesktop />;
}
