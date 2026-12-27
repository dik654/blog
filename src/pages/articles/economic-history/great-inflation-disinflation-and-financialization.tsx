import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { inflationFinancializationData } from "./economic-history-thematic-data";
import GreatInflationTimelineViz from "./great-inflation-disinflation-and-financialization/viz/GreatInflationTimelineViz";
import PurchasingPowerViz from "./great-inflation-disinflation-and-financialization/viz/PurchasingPowerViz";
import RateShockChainViz from "./great-inflation-disinflation-and-financialization/viz/RateShockChainViz";
import {
  COMPARE_SPEC,
  LIMITS_SPEC,
  LINKS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
} from "./great-inflation-disinflation-and-financialization/viz/sections.shorts";

const data = {
  ...inflationFinancializationData,
  // 절 id → 문단 0 앞(h2 바로 아래)에 절 첫 그림을 둔다.
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={LINKS_SPEC} /> },
    case: { 0: <PurchasingPowerViz /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <RateShockChainViz /> },
    source: { 0: <GreatInflationTimelineViz /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
};

export default function GreatInflationDisinflationAndFinancializationArticle() {
  return <WorldHistoryArticle data={data} />;
}
