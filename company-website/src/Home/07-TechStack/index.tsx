import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import TechStackDesktop from "./desktop";
import TechStackTablet from "./tablet";
import TechStackMobile from "./mobile";

export default function TechStack() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <TechStackMobile />;
  if (bp === "tablet") return <TechStackTablet />;
  return <TechStackDesktop />;
}
