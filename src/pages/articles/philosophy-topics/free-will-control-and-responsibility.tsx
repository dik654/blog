import ShortExplainer from "@/components/viz/ShortExplainer";
import PhilosophyTopicArticle, { type PhilosophyTopicArticleData } from "./PhilosophyTopicArticle";
import FrankfurtBranchViz from "./free-will-control-and-responsibility/viz/FrankfurtBranchViz";
import ResponsibilityStagesViz from "./free-will-control-and-responsibility/viz/ResponsibilityStagesViz";
import {
  CASE_SPEC,
  FLOW_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./free-will-control-and-responsibility/viz/sections.shorts";
import { freedomData } from "./topic-data";

const data: PhilosophyTopicArticleData = {
  ...freedomData,
  // 절 id → 문단 0 앞(h2 바로 아래)에 절 첫 그림을 둔다.
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={FLOW_SPEC} /> },
    case: { 0: <ShortExplainer spec={CASE_SPEC} /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <ResponsibilityStagesViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <FrankfurtBranchViz /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
};

export default function FreeWillControlAndResponsibilityArticle() {
  return <PhilosophyTopicArticle data={data} />;
}
