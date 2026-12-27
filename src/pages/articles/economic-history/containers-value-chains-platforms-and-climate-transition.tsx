import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import FiveFlowsViz from "./containers-value-chains-platforms-and-climate-transition/viz/FiveFlowsViz";
import PriceShockViz from "./containers-value-chains-platforms-and-climate-transition/viz/PriceShockViz";
import ShockChainViz from "./containers-value-chains-platforms-and-climate-transition/viz/ShockChainViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./containers-value-chains-platforms-and-climate-transition/viz/sections.shorts";
import { supplyChainsPlatformsClimateData } from "./economic-history-thematic-data";

const data = {
  ...supplyChainsPlatformsClimateData,
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <FiveFlowsViz /> },
    case: { 0: <PriceShockViz /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <ShockChainViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
};

export default function ContainersValueChainsPlatformsAndClimateTransitionArticle() {
  return <WorldHistoryArticle data={data} />;
}
