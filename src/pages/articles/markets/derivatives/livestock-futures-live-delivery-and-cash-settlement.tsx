import ShortExplainer from "@/components/viz/ShortExplainer";
import { COWS_OVERVI, COWS_BLACK, COWS_NEED, COWS_NAMES, COWS_SOURCE, COWS_COMPAR, COWS_LIMITS } from "./livestock-futures-live-delivery-and-cash-settlement/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { livestockSettlementData } from "./derivative-applied-ledgers-data";
import BasisLadderViz from "./livestock-futures-live-delivery-and-cash-settlement/viz/BasisLadderViz";
import PathSplitViz from "./livestock-futures-live-delivery-and-cash-settlement/viz/PathSplitViz";
import YieldAdjustViz from "./livestock-futures-live-delivery-and-cash-settlement/viz/YieldAdjustViz";

export default function LivestockFuturesSettlementArticle() {
  return (
    <DerivativeDeepArticle
      data={livestockSettlementData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={COWS_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={COWS_BLACK} /> },
        "case": { 0: <YieldAdjustViz /> },
        "picture": { 0: <PathSplitViz /> },
        "need": { 0: <ShortExplainer spec={COWS_NEED} /> },
        "names": { 0: <ShortExplainer spec={COWS_NAMES} /> },
        "mechanism": { 0: <BasisLadderViz /> },
        "source": { 0: <ShortExplainer spec={COWS_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={COWS_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={COWS_LIMITS} /> },
      }}
    />
  );
}
