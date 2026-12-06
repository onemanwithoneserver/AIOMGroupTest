import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import HeroDesktop from "./desktop";
import HeroTablet from "./tablet";
import HeroMobile from "./mobile";

export default function Hero() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <HeroMobile />;
  if (bp === "tablet") return <HeroTablet />;
  return <HeroDesktop />;
}
