import LeadershipHero from "./01-Hero";
import OurLeadership from "./02-OurLeadership";
import OurTeam from "./03-OurTeam";
import JoinBanner from "./04-JoinBanner";
import type { PageView } from "../components/store/useAppStore";

export { LeadershipHero, OurLeadership, OurTeam, JoinBanner };

interface LeadershipPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  return (
    <>
      <LeadershipHero onNavigate={onNavigate} />
      <OurLeadership onNavigate={onNavigate} />
      <OurTeam onNavigate={onNavigate} />
      <JoinBanner onNavigate={onNavigate} />
    </>
  );
}

export default LeadershipPage;
