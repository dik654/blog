import ShortExplainer from "@/components/viz/ShortExplainer";
import CatalhoyukLayersViz from "./agriculture-settlement-and-neolithic-tradeoffs/viz/CatalhoyukLayersViz";
import GranaryTwoYearViz from "./agriculture-settlement-and-neolithic-tradeoffs/viz/GranaryTwoYearViz";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";
import { agricultureSettlementData } from "./global-history-foundations-expansion-data";
import {
  COMPARE_SPEC,
  LIMITS_SPEC,
  LINKS_SPEC,
  MECH_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
} from "./agriculture-settlement-and-neolithic-tradeoffs/viz/sections.shorts";

const data: WorldHistoryArticleData = {
  ...agricultureSettlementData,
  // 절 id → 문단 0 앞(h2 바로 아래)에 절 첫 그림을 둔다.
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={LINKS_SPEC} /> },
    case: { 0: <GranaryTwoYearViz /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <ShortExplainer spec={MECH_SPEC} /> },
    source: { 0: <CatalhoyukLayersViz /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
};

export default function AgricultureSettlementAndNeolithicTradeoffsArticle() {
  return <WorldHistoryArticle data={data} />;
}
