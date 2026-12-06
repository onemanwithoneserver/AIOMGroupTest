import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import { ContactDesktop } from "./desktop";
import { ContactTablet } from "./tablet";
import { ContactMobile } from "./mobile";

export function Contact() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ContactMobile />;
  if (bp === "tablet") return <ContactTablet />;
  return <ContactDesktop />;
}
