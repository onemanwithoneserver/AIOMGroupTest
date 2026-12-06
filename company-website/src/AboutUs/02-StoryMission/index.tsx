import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import StoryMissionDesktop from "./desktop";
import StoryMissionTablet from "./tablet";
import StoryMissionMobile from "./mobile";

export default function StoryMission() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <StoryMissionMobile />;
  if (bp === "tablet") return <StoryMissionTablet />;
  return <StoryMissionDesktop />;
}
