import ShortExplainer from "@/components/viz/ShortExplainer";
import { SALE_OVERVI, SALE_BLACK, SALE_NAMES, SALE_SOURCE, SALE_COMPAR, SALE_LIMITS } from "./derivatives-suitability-disclosure-and-sales-practice/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { salesPracticeData } from "./derivative-data";
import ExposureFitViz from "./derivatives-suitability-disclosure-and-sales-practice/viz/ExposureFitViz";
import ObligationSplitViz from "./derivatives-suitability-disclosure-and-sales-practice/viz/ObligationSplitViz";
import SalesProcessLoopViz from "./derivatives-suitability-disclosure-and-sales-practice/viz/SalesProcessLoopViz";
import SuitabilityBranchViz from "./derivatives-suitability-disclosure-and-sales-practice/viz/SuitabilityBranchViz";

export default function DerivativesSalesPracticeArticle() {
  return (
    <DerivativeDeepArticle
      data={salesPracticeData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={SALE_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={SALE_BLACK} /> },
        "case": { 0: <ObligationSplitViz /> },
        "picture": { 0: <SuitabilityBranchViz /> },
        "need": { 0: <ExposureFitViz /> },
        "names": { 0: <ShortExplainer spec={SALE_NAMES} /> },
        "mechanism": { 0: <SalesProcessLoopViz /> },
        "source": { 0: <ShortExplainer spec={SALE_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={SALE_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={SALE_LIMITS} /> },
      }}
    />
  );
}
