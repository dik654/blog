import ShortExplainer from "@/components/viz/ShortExplainer";
import { KRX_OVERVI, KRX_BLACK, KRX_CASE, KRX_PICTUR, KRX_NAMES, KRX_MECHAN, KRX_LIMITS } from "./krx-derivatives-contract-orders-and-daily-settlement/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { krxDerivativesMechanicsData } from "./derivative-curriculum-gaps-data";
import PartialFillViz from "./krx-derivatives-contract-orders-and-daily-settlement/viz/PartialFillViz";
import SettlementExitViz from "./krx-derivatives-contract-orders-and-daily-settlement/viz/SettlementExitViz";
import TickGridViz from "./krx-derivatives-contract-orders-and-daily-settlement/viz/TickGridViz";

export default function KrxDerivativesMechanicsArticle() {
  return (
    <DerivativeDeepArticle
      data={krxDerivativesMechanicsData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={KRX_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={KRX_BLACK} /> },
        "case": { 0: <ShortExplainer spec={KRX_CASE} /> },
        "picture": { 0: <ShortExplainer spec={KRX_PICTUR} /> },
        "need": { 0: <PartialFillViz /> },
        "names": { 0: <ShortExplainer spec={KRX_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={KRX_MECHAN} /> },
        "source": { 0: <TickGridViz /> },
        "comparison": { 0: <SettlementExitViz /> },
        "limits": { 0: <ShortExplainer spec={KRX_LIMITS} /> },
      }}
    />
  );
}
