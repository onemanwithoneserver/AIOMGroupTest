import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import HowItWorksDesktop from "./desktop";
import HowItWorksMobile from "./mobile";
import HowItWorksTablet from "./tablet";

export default function HowItWorksSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <HowItWorksMobile />;
  if (bp === "tablet") return <HowItWorksTablet />;
  return <HowItWorksDesktop />;
}
