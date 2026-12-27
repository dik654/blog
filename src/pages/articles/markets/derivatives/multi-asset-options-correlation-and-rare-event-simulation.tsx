import ShortExplainer from "@/components/viz/ShortExplainer";
import { RARE_OVERVI, RARE_BLACK, RARE_MECHAN, RARE_SOURCE, RARE_COMPAR, RARE_LIMITS } from "./multi-asset-options-correlation-and-rare-event-simulation/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { multiAssetRareEventData } from "./derivative-operations-and-governance-data";
import BasketVarianceViz from "./multi-asset-options-correlation-and-rare-event-simulation/viz/BasketVarianceViz";
import CorrelatedShockViz from "./multi-asset-options-correlation-and-rare-event-simulation/viz/CorrelatedShockViz";
import ImportanceWeightViz from "./multi-asset-options-correlation-and-rare-event-simulation/viz/ImportanceWeightViz";
import RareHitErrorViz from "./multi-asset-options-correlation-and-rare-event-simulation/viz/RareHitErrorViz";

export default function MultiAssetRareEventArticle() {
  return (
    <DerivativeDeepArticle
      data={multiAssetRareEventData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={RARE_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={RARE_BLACK} /> },
        "case": { 0: <BasketVarianceViz /> },
        "picture": { 0: <CorrelatedShockViz /> },
        "need": { 0: <RareHitErrorViz /> },
        "names": { 0: <ImportanceWeightViz /> },
        "mechanism": { 0: <ShortExplainer spec={RARE_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={RARE_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={RARE_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={RARE_LIMITS} /> },
      }}
    />
  );
}
