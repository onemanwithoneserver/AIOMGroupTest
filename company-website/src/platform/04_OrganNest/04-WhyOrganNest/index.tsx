import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import WhyOrganNestDesktop from "./desktop";
import WhyOrganNestMobile from "./mobile";
import WhyOrganNestTablet from "./tablet";

export default function WhyOrganNestSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <WhyOrganNestMobile />;
  if (bp === "tablet") return <WhyOrganNestTablet />;
  return <WhyOrganNestDesktop />;
}
