import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE_OVERVI, CASE_BLACK, CASE_CASE, CASE_NEED, CASE_NAMES, CASE_SOURCE, CASE_COMPAR, CASE_LIMITS } from "./derivatives-complaints-dispute-resolution-and-evidence/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { disputesData } from "./derivative-professional-practice-data";
import ComplaintHandlingViz from "./derivatives-complaints-dispute-resolution-and-evidence/viz/ComplaintHandlingViz";
import EvidenceTimelineViz from "./derivatives-complaints-dispute-resolution-and-evidence/viz/EvidenceTimelineViz";

export default function DerivativesDisputesArticle() {
  return (
    <DerivativeDeepArticle
      data={disputesData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CASE_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={CASE_BLACK} /> },
        "case": { 0: <ShortExplainer spec={CASE_CASE} /> },
        "picture": { 0: <EvidenceTimelineViz /> },
        "need": { 0: <ShortExplainer spec={CASE_NEED} /> },
        "names": { 0: <ShortExplainer spec={CASE_NAMES} /> },
        "mechanism": { 0: <ComplaintHandlingViz /> },
        "source": { 0: <ShortExplainer spec={CASE_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={CASE_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CASE_LIMITS} /> },
      }}
    />
  );
}
