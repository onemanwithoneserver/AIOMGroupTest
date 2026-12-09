import ServicesHero from "./01-Hero";
import ServiceShowcase from "./02-ServiceShowcase";
import DeliveryProcess from "./03-DeliveryProcess";
import ServiceCTA from "./04-ServiceCTA";
import type { PageView } from "../components/store/useAppStore";

export { ServicesHero, ServiceShowcase, DeliveryProcess, ServiceCTA };

interface ServicesProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  return (
    <>
      <ServicesHero onNavigate={onNavigate} />
      <ServiceShowcase onNavigate={onNavigate} />
      <DeliveryProcess />
      <ServiceCTA onNavigate={onNavigate} />
    </>
  );
}

export default Services;
