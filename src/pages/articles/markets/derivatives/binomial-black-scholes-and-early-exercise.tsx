import ShortExplainer from "@/components/viz/ShortExplainer";
import { PUT_OVERVI, PUT_BLACK, PUT_PICTUR, PUT_NAMES, PUT_MECHAN, PUT_SOURCE, PUT_COMPAR, PUT_LIMITS } from "./binomial-black-scholes-and-early-exercise/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { optionPricingData } from "./derivative-model-data";
import AmericanPutTreeViz from "./binomial-black-scholes-and-early-exercise/viz/AmericanPutTreeViz";
import CrrConvergenceViz from "./binomial-black-scholes-and-early-exercise/viz/CrrConvergenceViz";

export default function BinomialBlackScholesArticle() {
  return (
    <DerivativeDeepArticle
      data={optionPricingData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={PUT_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={PUT_BLACK} /> },
        "case": { 0: <AmericanPutTreeViz /> },
        "picture": { 0: <ShortExplainer spec={PUT_PICTUR} /> },
        "need": { 0: <CrrConvergenceViz /> },
        "names": { 0: <ShortExplainer spec={PUT_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={PUT_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={PUT_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={PUT_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={PUT_LIMITS} /> },
      }}
    />
  );
}
