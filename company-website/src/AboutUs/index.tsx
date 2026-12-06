import AboutHero from "./01-Hero";
import ImpactStats from "./02-ImpactStats";
import StoryMission from "./02-StoryMission";
import ValuesAdvantage from "./03-ValuesAdvantage";
import Leadership from "./04-Leadership";
import Certifications from "./05-Certifications";
import type { PageView } from "../components/store/useAppStore";

export {
  AboutHero,
  ImpactStats,
  StoryMission,
  ValuesAdvantage,
  Leadership,
  Certifications,
};

interface AboutUsProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function AboutUs({ onNavigate }: AboutUsProps) {
  return (
    <>
      <AboutHero onNavigate={onNavigate} />
      <ImpactStats />
      <StoryMission />
      <ValuesAdvantage />
      <Leadership onNavigate={onNavigate} />
      <Certifications onNavigate={onNavigate} />
    </>
  );
}

export default AboutUs;
