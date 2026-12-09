import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { ServicesHeroProps } from "./data";
import ServicesHeroDesktop from "./desktop";
import ServicesHeroTablet from "./tablet";
import ServicesHeroMobile from "./mobile";

export default function ServicesHero({ onNavigate }: ServicesHeroProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ServicesHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ServicesHeroTablet onNavigate={onNavigate} />;
  return <ServicesHeroDesktop onNavigate={onNavigate} />;
}
