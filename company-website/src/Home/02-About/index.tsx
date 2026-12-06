import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import AboutDesktop from "./desktop";
import AboutTablet from "./tablet";
import AboutMobile from "./mobile";

export default function About() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <AboutMobile />;
  if (bp === "tablet") return <AboutTablet />;
  return <AboutDesktop />;
}
