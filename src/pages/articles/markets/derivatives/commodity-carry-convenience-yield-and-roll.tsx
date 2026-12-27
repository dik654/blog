import ShortExplainer from "@/components/viz/ShortExplainer";
import { OIL_OVERVI, OIL_BLACK, OIL_CASE, OIL_NEED, OIL_NAMES, OIL_SOURCE, OIL_COMPAR, OIL_LIMITS } from "./commodity-carry-convenience-yield-and-roll/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { commodityCarryData } from "./derivative-risk-data";
import ConvenienceThresholdViz from "./commodity-carry-convenience-yield-and-roll/viz/ConvenienceThresholdViz";
import RollContangoViz from "./commodity-carry-convenience-yield-and-roll/viz/RollContangoViz";

export default function CommodityCarryArticle() {
  return (
    <DerivativeDeepArticle
      data={commodityCarryData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={OIL_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={OIL_BLACK} /> },
        "case": { 0: <ShortExplainer spec={OIL_CASE} /> },
        "picture": { 0: <RollContangoViz /> },
        "need": { 0: <ShortExplainer spec={OIL_NEED} /> },
        "names": { 0: <ShortExplainer spec={OIL_NAMES} /> },
        "mechanism": { 0: <ConvenienceThresholdViz /> },
        "source": { 0: <ShortExplainer spec={OIL_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={OIL_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={OIL_LIMITS} /> },
      }}
    />
  );
}
