import ShortExplainer from "@/components/viz/ShortExplainer";
import { HAIR_OVERVI, HAIR_BLACK, HAIR_PICTUR, HAIR_NEED, HAIR_NAMES, HAIR_SOURCE, HAIR_COMPAR, HAIR_LIMITS } from "./collateral-optimization-eligibility-haircuts-and-liquidity/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { collateralOptimizationData } from "./derivative-curriculum-gaps-data";
import ConcentrationMixViz from "./collateral-optimization-eligibility-haircuts-and-liquidity/viz/ConcentrationMixViz";
import HaircutGrossUpViz from "./collateral-optimization-eligibility-haircuts-and-liquidity/viz/HaircutGrossUpViz";

export default function CollateralOptimizationArticle() {
  return (
    <DerivativeDeepArticle
      data={collateralOptimizationData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={HAIR_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={HAIR_BLACK} /> },
        "case": { 0: <HaircutGrossUpViz /> },
        "picture": { 0: <ShortExplainer spec={HAIR_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={HAIR_NEED} /> },
        "names": { 0: <ShortExplainer spec={HAIR_NAMES} /> },
        "mechanism": { 0: <ConcentrationMixViz /> },
        "source": { 0: <ShortExplainer spec={HAIR_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={HAIR_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={HAIR_LIMITS} /> },
      }}
    />
  );
}
