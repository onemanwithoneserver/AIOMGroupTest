import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import TrustAdoptionDesktop from "./desktop";
import TrustAdoptionMobile from "./mobile";
import TrustAdoptionTablet from "./tablet";

export default function TrustAdoptionSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <TrustAdoptionMobile />;
  if (bp === "tablet") return <TrustAdoptionTablet />;
  return <TrustAdoptionDesktop />;
}
