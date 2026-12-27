import ShortExplainer from "@/components/viz/ShortExplainer";
import { aggregatesData } from "./buddhist-aggregates-impermanence-and-not-self/data";
import EightSecondForkViz from "./buddhist-aggregates-impermanence-and-not-self/viz/EightSecondForkViz";
import FiveProcessesViz from "./buddhist-aggregates-impermanence-and-not-self/viz/FiveProcessesViz";
import ObservationGapViz from "./buddhist-aggregates-impermanence-and-not-self/viz/ObservationGapViz";
import SnQuestionGridViz from "./buddhist-aggregates-impermanence-and-not-self/viz/SnQuestionGridViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC } from "./buddhist-aggregates-impermanence-and-not-self/viz/sections.shorts";
import TraditionArticle from "./TraditionArticle";

// 절마다 첫 문단 앞에 그 절의 그림을 둔다. 나눠 담는 꼴은 audit-article-head가 절 목록을 읽는 방식이다.
const {...data} = aggregatesData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <FiveProcessesViz /> },
  case: { 0: <EightSecondForkViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <ObservationGapViz /> },
  source: { 0: <SnQuestionGridViz /> },
  comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function BuddhistAggregatesImpermanenceAndNotSelfArticle() {
  return <TraditionArticle data={data} />;
}
