import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import ConnectedExtensionsDesktop from "./desktop";
import ConnectedExtensionsTablet from "./tablet";
import ConnectedExtensionsMobile from "./mobile";

export default function ConnectedExtensions() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ConnectedExtensionsMobile />;
  if (bp === "tablet") return <ConnectedExtensionsTablet />;
  return <ConnectedExtensionsDesktop />;
}
