import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { FloatingContactProps } from "./data";
import { ContactDesktop } from "./desktop";
import { ContactTablet } from "./tablet";
import { ContactMobile } from "./mobile";

export function Contact({ onNavigate }: FloatingContactProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ContactMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ContactTablet onNavigate={onNavigate} />;
  return <ContactDesktop onNavigate={onNavigate} />;
}

export default Contact;
