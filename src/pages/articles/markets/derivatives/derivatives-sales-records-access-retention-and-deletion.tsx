import ShortExplainer from "@/components/viz/ShortExplainer";
import { REC_OVERVI, REC_BLACK, REC_NEED, REC_NAMES, REC_SOURCE, REC_COMPAR, REC_LIMITS } from "./derivatives-sales-records-access-retention-and-deletion/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { derivativesRecordsPrivacyData } from "./derivative-curriculum-gaps-data";
import AccessRequestViz from "./derivatives-sales-records-access-retention-and-deletion/viz/AccessRequestViz";
import CaseTimelineViz from "./derivatives-sales-records-access-retention-and-deletion/viz/CaseTimelineViz";
import RecordLifecycleViz from "./derivatives-sales-records-access-retention-and-deletion/viz/RecordLifecycleViz";

export default function DerivativesRecordsPrivacyArticle() {
  return (
    <DerivativeDeepArticle
      data={derivativesRecordsPrivacyData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={REC_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={REC_BLACK} /> },
        "case": { 0: <CaseTimelineViz /> },
        "picture": { 0: <RecordLifecycleViz /> },
        "need": { 0: <ShortExplainer spec={REC_NEED} /> },
        "names": { 0: <ShortExplainer spec={REC_NAMES} /> },
        "mechanism": { 0: <AccessRequestViz /> },
        "source": { 0: <ShortExplainer spec={REC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={REC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={REC_LIMITS} /> },
      }}
    />
  );
}
