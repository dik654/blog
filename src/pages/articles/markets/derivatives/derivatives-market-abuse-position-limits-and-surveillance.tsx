import ShortExplainer from "@/components/viz/ShortExplainer";
import { SURV_OVERVI, SURV_PICTUR, SURV_NEED, SURV_NAMES, SURV_MECHAN, SURV_SOURCE, SURV_COMPAR, SURV_LIMITS } from "./derivatives-market-abuse-position-limits-and-surveillance/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { marketAbuseData } from "./derivative-professional-practice-data";
import AggregationLimitViz from "./derivatives-market-abuse-position-limits-and-surveillance/viz/AggregationLimitViz";
import CancelledOrderViz from "./derivatives-market-abuse-position-limits-and-surveillance/viz/CancelledOrderViz";

export default function DerivativesMarketAbuseArticle() {
  return (
    <DerivativeDeepArticle
      data={marketAbuseData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={SURV_OVERVI} /> },
        "black-box": { 0: <CancelledOrderViz /> },
        "case": { 0: <AggregationLimitViz /> },
        "picture": { 0: <ShortExplainer spec={SURV_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={SURV_NEED} /> },
        "names": { 0: <ShortExplainer spec={SURV_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={SURV_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={SURV_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={SURV_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={SURV_LIMITS} /> },
      }}
    />
  );
}
