import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import CommonQuestionsDesktop from "./desktop";
import CommonQuestionsTablet from "./tablet";
import CommonQuestionsMobile from "./mobile";

export default function CommonQuestions() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CommonQuestionsMobile />;
  if (bp === "tablet") return <CommonQuestionsTablet />;
  return <CommonQuestionsDesktop />;
}
