import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { commercialLawInsolvencyData } from "./economic-history-institutional-data";
import InsolvencyPathViz from "./commercial-law-limited-liability-and-insolvency/viz/InsolvencyPathViz";
import RecoveryWaterfallViz from "./commercial-law-limited-liability-and-insolvency/viz/RecoveryWaterfallViz";
import VoteThresholdViz from "./commercial-law-limited-liability-and-insolvency/viz/VoteThresholdViz";
import {
  BLACK_BOX_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./commercial-law-limited-liability-and-insolvency/viz/sections.shorts";

// audit:article-head가 data 이름을 따라 절 id를 읽도록, 원본을 펼쳐 받은 뒤 그림만 덧붙인다.
const { ...data } = commercialLawInsolvencyData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BLACK_BOX_SPEC} /> },
  case: { 0: <RecoveryWaterfallViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <InsolvencyPathViz /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <VoteThresholdViz /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function CommercialLawLimitedLiabilityAndInsolvencyArticle() {
  return <WorldHistoryArticle data={data} />;
}
