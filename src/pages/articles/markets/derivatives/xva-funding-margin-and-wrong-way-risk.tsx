import ShortExplainer from "@/components/viz/ShortExplainer";
import { XVA_OVERVI, XVA_BLACK, XVA_CASE, XVA_NEED, XVA_NAMES, XVA_COMPAR, XVA_LIMITS } from "./xva-funding-margin-and-wrong-way-risk/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { xvaData } from "./derivative-model-data";
import MporFloorViz from "./xva-funding-margin-and-wrong-way-risk/viz/MporFloorViz";
import WrongWayAreaViz from "./xva-funding-margin-and-wrong-way-risk/viz/WrongWayAreaViz";
import XvaInputMapViz from "./xva-funding-margin-and-wrong-way-risk/viz/XvaInputMapViz";

export default function XvaFundingMarginArticle() {
  return (
    <DerivativeDeepArticle
      data={xvaData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={XVA_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={XVA_BLACK} /> },
        "case": { 0: <ShortExplainer spec={XVA_CASE} /> },
        "picture": { 0: <WrongWayAreaViz /> },
        "need": { 0: <ShortExplainer spec={XVA_NEED} /> },
        "names": { 0: <ShortExplainer spec={XVA_NAMES} /> },
        "mechanism": { 0: <XvaInputMapViz /> },
        "source": { 0: <MporFloorViz /> },
        "comparison": { 0: <ShortExplainer spec={XVA_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={XVA_LIMITS} /> },
      }}
    />
  );
}
