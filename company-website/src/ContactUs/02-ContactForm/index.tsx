import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import ContactFormSectionDesktop from "./desktop";
import ContactFormSectionTablet from "./tablet";
import ContactFormSectionMobile from "./mobile";

export default function ContactFormSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ContactFormSectionMobile />;
  if (bp === "tablet") return <ContactFormSectionTablet />;
  return <ContactFormSectionDesktop />;
}
