import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMP_OVERVI, COMP_BLACK, COMP_PICTUR, COMP_NEED, COMP_NAMES, COMP_SOURCE, COMP_COMPAR, COMP_LIMITS } from "./portfolio-compression-risk-tolerances-and-records/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { portfolioCompressionData } from "./derivative-curriculum-gaps-data";
import LedgerSyncViz from "./portfolio-compression-risk-tolerances-and-records/viz/LedgerSyncViz";
import NetGrossWalkViz from "./portfolio-compression-risk-tolerances-and-records/viz/NetGrossWalkViz";

export default function PortfolioCompressionArticle() {
  return (
    <DerivativeDeepArticle
      data={portfolioCompressionData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={COMP_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={COMP_BLACK} /> },
        "case": { 0: <NetGrossWalkViz /> },
        "picture": { 0: <ShortExplainer spec={COMP_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={COMP_NEED} /> },
        "names": { 0: <ShortExplainer spec={COMP_NAMES} /> },
        "mechanism": { 0: <LedgerSyncViz /> },
        "source": { 0: <ShortExplainer spec={COMP_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={COMP_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={COMP_LIMITS} /> },
      }}
    />
  );
}
