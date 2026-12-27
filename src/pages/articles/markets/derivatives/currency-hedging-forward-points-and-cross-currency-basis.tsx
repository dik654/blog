import ShortExplainer from "@/components/viz/ShortExplainer";
import { FX_OVERVI, FX_BLACK, FX_NEED, FX_MECHAN, FX_SOURCE, FX_COMPAR } from "./currency-hedging-forward-points-and-cross-currency-basis/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { currencyHedgeData } from "./derivative-risk-data";
import ForwardReplicationViz from "./currency-hedging-forward-points-and-cross-currency-basis/viz/ForwardReplicationViz";
import ForwardShortfallViz from "./currency-hedging-forward-points-and-cross-currency-basis/viz/ForwardShortfallViz";
import HedgeChoicePayoffViz from "./currency-hedging-forward-points-and-cross-currency-basis/viz/HedgeChoicePayoffViz";
import SwapImpliedRateViz from "./currency-hedging-forward-points-and-cross-currency-basis/viz/SwapImpliedRateViz";

export default function CurrencyHedgeArticle() {
  return (
    <DerivativeDeepArticle
      data={currencyHedgeData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={FX_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={FX_BLACK} /> },
        "case": { 0: <ForwardReplicationViz /> },
        "picture": { 0: <ForwardShortfallViz /> },
        "need": { 0: <ShortExplainer spec={FX_NEED} /> },
        "names": { 0: <SwapImpliedRateViz /> },
        "mechanism": { 0: <ShortExplainer spec={FX_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={FX_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={FX_COMPAR} /> },
        "limits": { 0: <HedgeChoicePayoffViz /> },
      }}
    />
  );
}
