import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import IndustriesDesktop from "./desktop";
import IndustriesTablet from "./tablet";
import IndustriesMobile from "./mobile";

export default function Industries() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <IndustriesMobile />;
  if (bp === "tablet") return <IndustriesTablet />;
  return <IndustriesDesktop />;
}
