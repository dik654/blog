import ShortExplainer from "@/components/viz/ShortExplainer";
import { TIME_OVERVI, TIME_BLACK, TIME_NEED, TIME_MECHAN, TIME_SOURCE, TIME_COMPAR, TIME_LIMITS } from "./derivatives-investigation-audit-trail-and-legal-hold/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { derivativesInvestigationData } from "./derivative-specialized-market-gaps-data";
import ClockZoomViz from "./derivatives-investigation-audit-trail-and-legal-hold/viz/ClockZoomViz";
import EvidenceMergeViz from "./derivatives-investigation-audit-trail-and-legal-hold/viz/EvidenceMergeViz";
import LegalHoldScopeViz from "./derivatives-investigation-audit-trail-and-legal-hold/viz/LegalHoldScopeViz";

export default function DerivativesInvestigationArticle() {
  return (
    <DerivativeDeepArticle
      data={derivativesInvestigationData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={TIME_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={TIME_BLACK} /> },
        "case": { 0: <ClockZoomViz /> },
        "picture": { 0: <EvidenceMergeViz /> },
        "need": { 0: <ShortExplainer spec={TIME_NEED} /> },
        "names": { 0: <LegalHoldScopeViz /> },
        "mechanism": { 0: <ShortExplainer spec={TIME_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={TIME_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={TIME_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={TIME_LIMITS} /> },
      }}
    />
  );
}
