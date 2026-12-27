import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { latinAmericaWorldMarketData } from "./economic-history-regional-data";
import ForexLedgerShockViz from "./latin-america-exports-import-substitution-and-debt/viz/ForexLedgerShockViz";
import OriginalSinGridViz from "./latin-america-exports-import-substitution-and-debt/viz/OriginalSinGridViz";
import PetrodollarLoopViz from "./latin-america-exports-import-substitution-and-debt/viz/PetrodollarLoopViz";
import {
  BOXES_SPEC,
  ISI_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  OVERVIEW_SPEC,
  SOURCE_SPEC,
  SPREAD_SPEC,
  TIMELINE_SPEC,
} from "./latin-america-exports-import-substitution-and-debt/viz/sections.shorts";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = latinAmericaWorldMarketData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BOXES_SPEC} /> },
  case: { 0: <ForexLedgerShockViz /> },
  picture: { 0: <ShortExplainer spec={TIMELINE_SPEC} /> },
  need: { 0: <ShortExplainer spec={ISI_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <ShortExplainer spec={SPREAD_SPEC} /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <PetrodollarLoopViz />, 2: <OriginalSinGridViz /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function Article() {
  return <WorldHistoryArticle data={data} />;
}
