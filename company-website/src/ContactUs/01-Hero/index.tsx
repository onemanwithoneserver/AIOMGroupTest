import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { ContactHeroProps } from "./data";
import ContactHeroDesktop from "./desktop";
import ContactHeroTablet from "./tablet";
import ContactHeroMobile from "./mobile";

export default function ContactHero({ onNavigate }: ContactHeroProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ContactHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ContactHeroTablet onNavigate={onNavigate} />;
  return <ContactHeroDesktop onNavigate={onNavigate} />;
}
