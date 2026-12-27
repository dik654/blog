import ShortExplainer from "@/components/viz/ShortExplainer";
import { TEST_OVERVI, TEST_CASE, TEST_NEED, TEST_NAMES, TEST_MECHAN, TEST_SOURCE, TEST_COMPAR, TEST_LIMITS } from "./market-risk-backtesting-pnl-attribution-and-model-governance/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { marketRiskValidationData } from "./derivative-model-data";
import HypoActualViz from "./market-risk-backtesting-pnl-attribution-and-model-governance/viz/HypoActualViz";
import PnlLayersViz from "./market-risk-backtesting-pnl-attribution-and-model-governance/viz/PnlLayersViz";

export default function MarketRiskBacktestingArticle() {
  return (
    <DerivativeDeepArticle
      data={marketRiskValidationData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={TEST_OVERVI} /> },
        "black-box": { 0: <PnlLayersViz /> },
        "case": { 0: <ShortExplainer spec={TEST_CASE} /> },
        "picture": { 0: <HypoActualViz /> },
        "need": { 0: <ShortExplainer spec={TEST_NEED} /> },
        "names": { 0: <ShortExplainer spec={TEST_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={TEST_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={TEST_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={TEST_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={TEST_LIMITS} /> },
      }}
    />
  );
}
