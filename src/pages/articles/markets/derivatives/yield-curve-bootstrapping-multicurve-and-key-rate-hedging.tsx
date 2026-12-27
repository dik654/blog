import ShortExplainer from "@/components/viz/ShortExplainer";
import { YIELD_OVERVI, YIELD_BLACK, YIELD_PICTUR, YIELD_NAMES, YIELD_SOURCE, YIELD_COMPAR, YIELD_LIMITS } from "./yield-curve-bootstrapping-multicurve-and-key-rate-hedging/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { yieldCurveData } from "./derivative-model-data";
import BootstrapDiscountViz from "./yield-curve-bootstrapping-multicurve-and-key-rate-hedging/viz/BootstrapDiscountViz";
import KeyRateViz from "./yield-curve-bootstrapping-multicurve-and-key-rate-hedging/viz/KeyRateViz";
import TwoCurveViz from "./yield-curve-bootstrapping-multicurve-and-key-rate-hedging/viz/TwoCurveViz";

export default function YieldCurveBootstrappingArticle() {
  return (
    <DerivativeDeepArticle
      data={yieldCurveData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={YIELD_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={YIELD_BLACK} /> },
        "case": { 0: <BootstrapDiscountViz /> },
        "picture": { 0: <ShortExplainer spec={YIELD_PICTUR} /> },
        "need": { 0: <TwoCurveViz /> },
        "names": { 0: <ShortExplainer spec={YIELD_NAMES} /> },
        "mechanism": { 0: <KeyRateViz /> },
        "source": { 0: <ShortExplainer spec={YIELD_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={YIELD_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={YIELD_LIMITS} /> },
      }}
    />
  );
}
