import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import ServicesDesktop from "./desktop";
import ServicesTablet from "./tablet";
import ServicesMobile from "./mobile";

export default function Services() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ServicesMobile />;
  if (bp === "tablet") return <ServicesTablet />;
  return <ServicesDesktop />;
}
