import ShortExplainer from "@/components/viz/ShortExplainer";
import { PNL_OVERVI, PNL_BLACK, PNL_NEED, PNL_NAMES, PNL_MECHAN, PNL_SOURCE, PNL_COMPAR, PNL_LIMITS } from "./equity-dispersion-pnl-attribution-and-rebalancing-costs/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { dispersionPnlAttributionData } from "./derivative-applied-ledgers-data";
import PnlWaterfallViz from "./equity-dispersion-pnl-attribution-and-rebalancing-costs/viz/PnlWaterfallViz";
import LegLedgerFlowViz from "./equity-dispersion-pnl-attribution-and-rebalancing-costs/viz/LegLedgerFlowViz";

export default function EquityDispersionPnlAttributionArticle() {
  return (
    <DerivativeDeepArticle
      data={dispersionPnlAttributionData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={PNL_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={PNL_BLACK} /> },
        "case": { 0: <PnlWaterfallViz /> },
        "picture": { 0: <LegLedgerFlowViz /> },
        "need": { 0: <ShortExplainer spec={PNL_NEED} /> },
        "names": { 0: <ShortExplainer spec={PNL_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={PNL_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={PNL_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={PNL_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={PNL_LIMITS} /> },
      }}
    />
  );
}
