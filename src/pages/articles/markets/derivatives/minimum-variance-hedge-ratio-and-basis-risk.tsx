import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEDGE_OVERVI, HEDGE_BLACK, HEDGE_CASE, HEDGE_NEED, HEDGE_NAMES, HEDGE_MECHAN, HEDGE_SOURCE, HEDGE_COMPAR, HEDGE_LIMITS } from "./minimum-variance-hedge-ratio-and-basis-risk/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { minimumVarianceHedgeData } from "./derivative-model-data";
import HedgeDayViz from "./minimum-variance-hedge-ratio-and-basis-risk/viz/HedgeDayViz";
import VarianceCurveViz from "./minimum-variance-hedge-ratio-and-basis-risk/viz/VarianceCurveViz";

export default function MinimumVarianceHedgeRatioArticle() {
  return (
    <DerivativeDeepArticle
      data={minimumVarianceHedgeData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={HEDGE_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={HEDGE_BLACK} /> },
        "case": { 0: <ShortExplainer spec={HEDGE_CASE} /> },
        "picture": { 0: <HedgeDayViz />, 1: <VarianceCurveViz /> },
        "need": { 0: <ShortExplainer spec={HEDGE_NEED} /> },
        "names": { 0: <ShortExplainer spec={HEDGE_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={HEDGE_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={HEDGE_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={HEDGE_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={HEDGE_LIMITS} /> },
      }}
    />
  );
}
