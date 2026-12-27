import ShortExplainer from "@/components/viz/ShortExplainer";
import PhilosophyTopicArticle from "./PhilosophyTopicArticle";
import PartsReplacementViz from "./identity-through-change/viz/PartsReplacementViz";
import PersistenceViewsViz from "./identity-through-change/viz/PersistenceViewsViz";
import { CLUES_SPEC, JUDGE_SPEC, KINDS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PERSON_SPEC, SHIP_SPEC } from "./identity-through-change/viz/sections.shorts";
import { identityData } from "./topic-data";

// 절마다 첫 문단 앞에 그 절의 그림을 둔다. 나눠 담는 꼴은 audit-article-head가 절 목록을 읽는 방식이다.
const {...data} = identityData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={CLUES_SPEC} /> },
  case: { 0: <PartsReplacementViz /> },
  picture: { 0: <ShortExplainer spec={KINDS_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <ShortExplainer spec={JUDGE_SPEC} /> },
  source: { 0: <ShortExplainer spec={SHIP_SPEC} /> },
  comparison: { 0: <PersistenceViewsViz /> },
  limits: { 0: <ShortExplainer spec={PERSON_SPEC} /> },
};

export default function IdentityThroughChangeArticle() {
  return <PhilosophyTopicArticle data={data} />;
}
