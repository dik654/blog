import ShortExplainer from "@/components/viz/ShortExplainer";
import { AML_OVERVI, AML_BLACK, AML_CASE, AML_NEED, AML_NAMES, AML_SOURCE, AML_COMPAR, AML_LIMITS } from "./derivatives-aml-kyc-and-suspicious-transaction-monitoring/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { derivativesAmlData } from "./derivative-professional-practice-data";
import AlertDecisionViz from "./derivatives-aml-kyc-and-suspicious-transaction-monitoring/viz/AlertDecisionViz";
import CaseTimelineViz from "./derivatives-aml-kyc-and-suspicious-transaction-monitoring/viz/CaseTimelineViz";

export default function DerivativesAmlArticle() {
  return (
    <DerivativeDeepArticle
      data={derivativesAmlData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={AML_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={AML_BLACK} /> },
        "case": { 0: <ShortExplainer spec={AML_CASE} /> },
        "picture": { 0: <CaseTimelineViz /> },
        "need": { 0: <ShortExplainer spec={AML_NEED} /> },
        "names": { 0: <ShortExplainer spec={AML_NAMES} /> },
        "mechanism": { 0: <AlertDecisionViz /> },
        "source": { 0: <ShortExplainer spec={AML_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={AML_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={AML_LIMITS} /> },
      }}
    />
  );
}
