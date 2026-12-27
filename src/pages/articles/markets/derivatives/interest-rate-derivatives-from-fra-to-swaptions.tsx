import ShortExplainer from "@/components/viz/ShortExplainer";
import { FRA_OVERVI, FRA_BLACK, FRA_NEED, FRA_NAMES, FRA_MECHAN, FRA_COMPAR, FRA_LIMITS } from "./interest-rate-derivatives-from-fra-to-swaptions/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { ratesData } from "./derivative-data";
import FraTimelineViz from "./interest-rate-derivatives-from-fra-to-swaptions/viz/FraTimelineViz";
import ProductStripViz from "./interest-rate-derivatives-from-fra-to-swaptions/viz/ProductStripViz";
import SwapRateBalanceViz from "./interest-rate-derivatives-from-fra-to-swaptions/viz/SwapRateBalanceViz";

export default function InterestRateDerivativesArticle() {
  return (
    <DerivativeDeepArticle
      data={ratesData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={FRA_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={FRA_BLACK} /> },
        "case": { 0: <FraTimelineViz /> },
        "picture": { 0: <ProductStripViz /> },
        "need": { 0: <ShortExplainer spec={FRA_NEED} /> },
        "names": { 0: <ShortExplainer spec={FRA_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={FRA_MECHAN} /> },
        "source": { 0: <SwapRateBalanceViz /> },
        "comparison": { 0: <ShortExplainer spec={FRA_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={FRA_LIMITS} /> },
      }}
    />
  );
}
