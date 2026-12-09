import ServicesHero from "./01-Hero";
import ServiceShowcase from "./02-ServiceShowcase";
import DeliveryProcess from "./03-DeliveryProcess";
import CommonQuestions from "./04-CommonQuestions";
import ServiceCTA from "./05-ServiceCTA";
import type { PageView } from "../components/store/useAppStore";

export {
  ServicesHero,
  ServiceShowcase,
  DeliveryProcess,
  CommonQuestions,
  ServiceCTA,
};

interface ServicesProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  return (
    <>
      <ServicesHero onNavigate={onNavigate} />
      <ServiceShowcase onNavigate={onNavigate} />
      <DeliveryProcess />
      <CommonQuestions />
      <ServiceCTA onNavigate={onNavigate} />
    </>
  );
}

export default Services;
