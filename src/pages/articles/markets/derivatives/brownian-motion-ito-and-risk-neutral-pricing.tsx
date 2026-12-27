import ShortExplainer from "@/components/viz/ShortExplainer";
import { ITO_OVERVI, ITO_PICTUR, ITO_NEED, ITO_NAMES, ITO_SOURCE, ITO_COMPAR, ITO_LIMITS } from "./brownian-motion-ito-and-risk-neutral-pricing/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { stochasticCalculusData } from "./derivative-advanced-model-data";
import ConvexGapViz from "./brownian-motion-ito-and-risk-neutral-pricing/viz/ConvexGapViz";
import HedgeCancelViz from "./brownian-motion-ito-and-risk-neutral-pricing/viz/HedgeCancelViz";
import SplitDayViz from "./brownian-motion-ito-and-risk-neutral-pricing/viz/SplitDayViz";

const VIZ_BEFORE = {
  "overview": { 0: <ShortExplainer spec={ITO_OVERVI} /> },
  "black-box": { 0: <SplitDayViz /> },
  "case": { 0: <ConvexGapViz /> },
  "picture": { 0: <ShortExplainer spec={ITO_PICTUR} /> },
  "need": { 0: <ShortExplainer spec={ITO_NEED} /> },
  "names": { 0: <ShortExplainer spec={ITO_NAMES} /> },
  "mechanism": { 0: <HedgeCancelViz /> },
  "source": { 0: <ShortExplainer spec={ITO_SOURCE} /> },
  "comparison": { 0: <ShortExplainer spec={ITO_COMPAR} /> },
  "limits": { 0: <ShortExplainer spec={ITO_LIMITS} /> },
} as const;

export default function BrownianItoPricingArticle() {
  return <DerivativeDeepArticle data={stochasticCalculusData} vizBefore={VIZ_BEFORE} />;
}
