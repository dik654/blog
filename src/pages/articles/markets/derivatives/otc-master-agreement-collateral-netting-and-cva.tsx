import ShortExplainer from "@/components/viz/ShortExplainer";
import { OTC_OVERVI, OTC_BLACK, OTC_PICTUR, OTC_NAMES, OTC_MECHAN, OTC_SOURCE, OTC_COMPAR, OTC_LIMITS } from "./otc-master-agreement-collateral-netting-and-cva/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { otcLifecycleData } from "./derivative-risk-data";
import MarginTimeViz from "./otc-master-agreement-collateral-netting-and-cva/viz/MarginTimeViz";
import NettingCollateralViz from "./otc-master-agreement-collateral-netting-and-cva/viz/NettingCollateralViz";

export default function OtcLifecycleArticle() {
  return (
    <DerivativeDeepArticle
      data={otcLifecycleData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={OTC_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={OTC_BLACK} /> },
        "case": { 0: <NettingCollateralViz /> },
        "picture": { 0: <ShortExplainer spec={OTC_PICTUR} /> },
        "need": { 0: <MarginTimeViz /> },
        "names": { 0: <ShortExplainer spec={OTC_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={OTC_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={OTC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={OTC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={OTC_LIMITS} /> },
      }}
    />
  );
}
