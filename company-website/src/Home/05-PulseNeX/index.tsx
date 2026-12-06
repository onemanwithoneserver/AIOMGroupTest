import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import PulseNeXDesktop from "./desktop";
import PulseNeXTablet from "./tablet";
import PulseNeXMobile from "./mobile";

export default function PulseNeX() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <PulseNeXMobile />;
  if (bp === "tablet") return <PulseNeXTablet />;
  return <PulseNeXDesktop />;
}
