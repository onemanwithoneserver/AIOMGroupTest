import Hero from "./01-Hero";
import About from "./02-About";
import Clients from "./03-Clients";
import Services from "./04-Services";
import PulseNeX from "./05-PulseNeX";
import Industries from "./06-Industries";
import TechStack from "./07-TechStack";
import Stats from "./08-Stats";
import { Team } from "./09-Team";
import { Contact } from "./10-Contact";

export {
  Hero,
  About,
  Clients,
  Services,
  PulseNeX,
  Industries,
  TechStack,
  Stats,
  Team,
  Contact,
};

export function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Clients />
      <Services />
      <PulseNeX />
      <Industries />
      <TechStack />
      <Stats />
      <Team />
      <Contact />
    </main>
  );
}

export default Home;
