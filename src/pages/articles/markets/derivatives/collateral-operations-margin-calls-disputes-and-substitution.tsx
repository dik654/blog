import ShortExplainer from "@/components/viz/ShortExplainer";
import { COLL_BLACK, COLL_CASE, COLL_PICTUR, COLL_NAMES, COLL_MECHAN, COLL_COMPAR, COLL_LIMITS } from "./collateral-operations-margin-calls-disputes-and-substitution/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { collateralOperationsData } from "./derivative-operations-and-governance-data";
import MarginCallWaterfallViz from "./collateral-operations-margin-calls-disputes-and-substitution/viz/MarginCallWaterfallViz";
import ResponseDeadlineViz from "./collateral-operations-margin-calls-disputes-and-substitution/viz/ResponseDeadlineViz";
import SubstitutionOrderViz from "./collateral-operations-margin-calls-disputes-and-substitution/viz/SubstitutionOrderViz";

export default function CollateralOperationsArticle() {
  return (
    <DerivativeDeepArticle
      data={collateralOperationsData}
      vizBefore={{
        "overview": { 0: <MarginCallWaterfallViz /> },
        "black-box": { 0: <ShortExplainer spec={COLL_BLACK} /> },
        "case": { 0: <ShortExplainer spec={COLL_CASE} /> },
        "picture": { 0: <ShortExplainer spec={COLL_PICTUR} /> },
        "need": { 0: <SubstitutionOrderViz /> },
        "names": { 0: <ShortExplainer spec={COLL_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={COLL_MECHAN} /> },
        "source": { 0: <ResponseDeadlineViz /> },
        "comparison": { 0: <ShortExplainer spec={COLL_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={COLL_LIMITS} /> },
      }}
    />
  );
}
