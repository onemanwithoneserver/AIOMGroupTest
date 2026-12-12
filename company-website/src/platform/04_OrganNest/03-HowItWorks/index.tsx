import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import HowOrganNestDesktop from "./desktop";
import HowOrganNestMobile from "./mobile";
import HowOrganNestTablet from "./tablet";

export default function HowOrganNestSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <HowOrganNestMobile />;
  if (bp === "tablet") return <HowOrganNestTablet />;
  return <HowOrganNestDesktop />;
}
