import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import ConnectedEcosystemDesktop from "./desktop";
import ConnectedEcosystemMobile from "./mobile";
import ConnectedEcosystemTablet from "./tablet";

export default function ConnectedEcosystemSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ConnectedEcosystemMobile />;
  if (bp === "tablet") return <ConnectedEcosystemTablet />;
  return <ConnectedEcosystemDesktop />;
}
