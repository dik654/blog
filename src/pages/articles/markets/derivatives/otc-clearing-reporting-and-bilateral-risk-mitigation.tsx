import ShortExplainer from "@/components/viz/ShortExplainer";
import { REP_OVERVI, REP_BLACK, REP_NEED, REP_NAMES, REP_MECHAN, REP_SOURCE, REP_COMPAR, REP_LIMITS } from "./otc-clearing-reporting-and-bilateral-risk-mitigation/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { otcInfrastructureData } from "./derivative-jurisdiction-data";
import ContractDenominatorViz from "./otc-clearing-reporting-and-bilateral-risk-mitigation/viz/ContractDenominatorViz";
import RiskAndDataRouteViz from "./otc-clearing-reporting-and-bilateral-risk-mitigation/viz/RiskAndDataRouteViz";

export default function OtcClearingReportingArticle() {
  return (
    <DerivativeDeepArticle
      data={otcInfrastructureData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={REP_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={REP_BLACK} /> },
        "case": { 0: <ContractDenominatorViz /> },
        "picture": { 0: <RiskAndDataRouteViz /> },
        "need": { 0: <ShortExplainer spec={REP_NEED} /> },
        "names": { 0: <ShortExplainer spec={REP_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={REP_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={REP_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={REP_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={REP_LIMITS} /> },
      }}
    />
  );
}
