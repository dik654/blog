import ShortExplainer from "@/components/viz/ShortExplainer";
import { GREEK_OVERVI, GREEK_BLACK, GREEK_PICTUR, GREEK_NEED, GREEK_NAMES, GREEK_SOURCE, GREEK_COMPAR, GREEK_LIMITS } from "./option-greeks-volatility-and-dynamic-hedging/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { greeksData } from "./derivative-data";
import GammaCurveViz from "./option-greeks-volatility-and-dynamic-hedging/viz/GammaCurveViz";
import RehedgeViz from "./option-greeks-volatility-and-dynamic-hedging/viz/RehedgeViz";

export default function OptionGreeksArticle() {
  return (
    <DerivativeDeepArticle
      data={greeksData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={GREEK_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={GREEK_BLACK} /> },
        "case": { 0: <GammaCurveViz /> },
        "picture": { 0: <ShortExplainer spec={GREEK_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={GREEK_NEED} /> },
        "names": { 0: <ShortExplainer spec={GREEK_NAMES} /> },
        "mechanism": { 0: <RehedgeViz /> },
        "source": { 0: <ShortExplainer spec={GREEK_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={GREEK_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={GREEK_LIMITS} /> },
      }}
    />
  );
}
