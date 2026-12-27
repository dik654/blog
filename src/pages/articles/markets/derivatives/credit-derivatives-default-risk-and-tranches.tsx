import ShortExplainer from "@/components/viz/ShortExplainer";
import { CDS_OVERVI, CDS_CASE, CDS_NAMES, CDS_MECHAN, CDS_SOURCE, CDS_COMPAR, CDS_LIMITS } from "./credit-derivatives-default-risk-and-tranches/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { creditDerivativeData } from "./derivative-risk-data";
import CorrelationTrancheViz from "./credit-derivatives-default-risk-and-tranches/viz/CorrelationTrancheViz";
import SettlementPathsViz from "./credit-derivatives-default-risk-and-tranches/viz/SettlementPathsViz";
import TrancheFillViz from "./credit-derivatives-default-risk-and-tranches/viz/TrancheFillViz";

export default function CreditDerivativeArticle() {
  return (
    <DerivativeDeepArticle
      data={creditDerivativeData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CDS_OVERVI} /> },
        "black-box": { 0: <SettlementPathsViz /> },
        "case": { 0: <ShortExplainer spec={CDS_CASE} /> },
        "picture": { 0: <TrancheFillViz /> },
        "need": { 0: <CorrelationTrancheViz /> },
        "names": { 0: <ShortExplainer spec={CDS_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={CDS_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={CDS_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={CDS_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CDS_LIMITS} /> },
      }}
    />
  );
}
