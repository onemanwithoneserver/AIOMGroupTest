import ContactHero from "./01-Hero";
import ContactFormSection from "./02-ContactForm";
import LocationsMap from "./03-LocationsMap";
import type { PageView } from "../components/store/useAppStore";

export { ContactHero, ContactFormSection, LocationsMap };

interface ContactUsProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function ContactUs({ onNavigate }: ContactUsProps) {
  return (
    <>
      <ContactHero onNavigate={onNavigate} />
      <LocationsMap />
      <ContactFormSection />
    </>
  );
}

export default ContactUs;
