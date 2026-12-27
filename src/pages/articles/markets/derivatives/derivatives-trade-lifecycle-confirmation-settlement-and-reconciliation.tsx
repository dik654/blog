import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIFE_OVERVI, LIFE_BLACK, LIFE_NAMES, LIFE_MECHAN, LIFE_SOURCE, LIFE_COMPAR } from "./derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { tradeLifecycleData } from "./derivative-operations-and-governance-data";
import ErrorSpreadViz from "./derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation/viz/ErrorSpreadViz";
import EventLogViz from "./derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation/viz/EventLogViz";
import ReconcileViz from "./derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation/viz/ReconcileViz";
import StatusLanesViz from "./derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation/viz/StatusLanesViz";

export default function DerivativesTradeLifecycleArticle() {
  return (
    <DerivativeDeepArticle
      data={tradeLifecycleData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={LIFE_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={LIFE_BLACK} /> },
        "case": { 0: <ErrorSpreadViz /> },
        "picture": { 0: <EventLogViz /> },
        "need": { 0: <ReconcileViz /> },
        "names": { 0: <ShortExplainer spec={LIFE_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={LIFE_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={LIFE_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={LIFE_COMPAR} /> },
        "limits": { 0: <StatusLanesViz /> },
      }}
    />
  );
}
