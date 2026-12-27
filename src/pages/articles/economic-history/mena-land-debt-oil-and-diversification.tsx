import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { menaLandOilData } from "./economic-history-regional-data";
import DebtControlTimelineViz from "./mena-land-debt-oil-and-diversification/viz/DebtControlTimelineViz";
import OilShockGapViz from "./mena-land-debt-oil-and-diversification/viz/OilShockGapViz";
import PetrodollarRecyclingViz from "./mena-land-debt-oil-and-diversification/viz/PetrodollarRecyclingViz";
import {
  BLACK_BOX_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  MECHANISM_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./mena-land-debt-oil-and-diversification/viz/sections.shorts";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = menaLandOilData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BLACK_BOX_SPEC} /> },
  case: { 0: <OilShockGapViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} />, 1: <DebtControlTimelineViz /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <ShortExplainer spec={MECHANISM_SPEC} />, 1: <PetrodollarRecyclingViz /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function Article() {
  return <WorldHistoryArticle data={data} />;
}
