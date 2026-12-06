import Hero from "./01-Hero";
import About from "./02-About";
import Clients from "./03-Clients";
import Services from "./04-Services";
import PulseNeX from "./05-PulseNeX";
import Industries from "./06-Industries";
import TechStack from "./07-TechStack";
import { Contact } from "./10-Contact";
import type { PageView } from "../components/store/useAppStore";

export {
  Hero,
  About,
  Clients,
  Services,
  PulseNeX,
  Industries,
  TechStack,
  Contact,
};

interface HomeProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <PulseNeX />
      <Industries />
      <TechStack />
      <About onNavigate={onNavigate} />
      <Contact onNavigate={onNavigate} />
    </>
  );
}

export default Home;
