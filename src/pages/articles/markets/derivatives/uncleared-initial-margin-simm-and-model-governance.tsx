import ShortExplainer from "@/components/viz/ShortExplainer";
import { SIMM_BLACK, SIMM_NEED, SIMM_NAMES, SIMM_SOURCE, SIMM_LIMITS } from "./uncleared-initial-margin-simm-and-model-governance/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { unclearedInitialMarginData } from "./derivative-operations-and-governance-data";
import CloseOutGapViz from "./uncleared-initial-margin-simm-and-model-governance/viz/CloseOutGapViz";
import CorrelationAggregationViz from "./uncleared-initial-margin-simm-and-model-governance/viz/CorrelationAggregationViz";
import SimmControlLoopViz from "./uncleared-initial-margin-simm-and-model-governance/viz/SimmControlLoopViz";
import SimmVersionTimelineViz from "./uncleared-initial-margin-simm-and-model-governance/viz/SimmVersionTimelineViz";
import VmImFlowViz from "./uncleared-initial-margin-simm-and-model-governance/viz/VmImFlowViz";

export default function UnclearedInitialMarginArticle() {
  return (
    <DerivativeDeepArticle
      data={unclearedInitialMarginData}
      vizBefore={{
        "overview": { 0: <CloseOutGapViz /> },
        "black-box": { 0: <ShortExplainer spec={SIMM_BLACK} /> },
        "case": { 0: <CorrelationAggregationViz /> },
        "picture": { 0: <VmImFlowViz /> },
        "need": { 0: <ShortExplainer spec={SIMM_NEED} /> },
        "names": { 0: <ShortExplainer spec={SIMM_NAMES} /> },
        "mechanism": { 0: <SimmControlLoopViz /> },
        "source": { 0: <ShortExplainer spec={SIMM_SOURCE} /> },
        "comparison": { 0: <SimmVersionTimelineViz /> },
        "limits": { 0: <ShortExplainer spec={SIMM_LIMITS} /> },
      }}
    />
  );
}
