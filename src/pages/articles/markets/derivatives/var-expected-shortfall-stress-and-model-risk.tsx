import ShortExplainer from "@/components/viz/ShortExplainer";
import { TAIL_OVERVI, TAIL_PICTUR, TAIL_NEED, TAIL_NAMES, TAIL_SOURCE, TAIL_COMPAR, TAIL_LIMITS } from "./var-expected-shortfall-stress-and-model-risk/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { marketRiskData } from "./derivative-risk-data";
import LossTailViz from "./var-expected-shortfall-stress-and-model-risk/viz/LossTailViz";
import RepriceVsLinearViz from "./var-expected-shortfall-stress-and-model-risk/viz/RepriceVsLinearViz";
import RiskLoopViz from "./var-expected-shortfall-stress-and-model-risk/viz/RiskLoopViz";

export default function MarketRiskArticle() {
  return (
    <DerivativeDeepArticle
      data={marketRiskData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={TAIL_OVERVI} /> },
        "black-box": { 0: <RepriceVsLinearViz /> },
        "case": { 0: <LossTailViz /> },
        "picture": { 0: <ShortExplainer spec={TAIL_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={TAIL_NEED} /> },
        "names": { 0: <ShortExplainer spec={TAIL_NAMES} /> },
        "mechanism": { 0: <RiskLoopViz /> },
        "source": { 0: <ShortExplainer spec={TAIL_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={TAIL_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={TAIL_LIMITS} /> },
      }}
    />
  );
}
