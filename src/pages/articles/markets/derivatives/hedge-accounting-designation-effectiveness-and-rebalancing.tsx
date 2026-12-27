import ShortExplainer from "@/components/viz/ShortExplainer";
import { ACC_OVERVI, ACC_BLACK, ACC_PICTUR, ACC_NAMES, ACC_MECHAN, ACC_SOURCE, ACC_COMPAR, ACC_LIMITS } from "./hedge-accounting-designation-effectiveness-and-rebalancing/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { hedgeAccountingData } from "./derivative-professional-practice-data";
import RebalanceViz from "./hedge-accounting-designation-effectiveness-and-rebalancing/viz/RebalanceViz";
import SwapFlowViz from "./hedge-accounting-designation-effectiveness-and-rebalancing/viz/SwapFlowViz";

export default function HedgeAccountingArticle() {
  return (
    <DerivativeDeepArticle
      data={hedgeAccountingData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={ACC_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={ACC_BLACK} /> },
        "case": { 0: <SwapFlowViz /> },
        "picture": { 0: <ShortExplainer spec={ACC_PICTUR} /> },
        "need": { 0: <RebalanceViz /> },
        "names": { 0: <ShortExplainer spec={ACC_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={ACC_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={ACC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={ACC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={ACC_LIMITS} /> },
      }}
    />
  );
}
