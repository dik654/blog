import ShortExplainer from "@/components/viz/ShortExplainer";
import { RENT_OVERVI, RENT_BLACK, RENT_CASE, RENT_NEED, RENT_NAMES, RENT_MECHAN, RENT_SOURCE, RENT_LIMITS } from "./fractional-investment-trust-beneficiary-certificates/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { fractionalTrustCertificatesData } from "./derivative-specialized-market-gaps-data";
import TradingScopeTimelineViz from "./fractional-investment-trust-beneficiary-certificates/viz/TradingScopeTimelineViz";
import TrustCashFlowViz from "./fractional-investment-trust-beneficiary-certificates/viz/TrustCashFlowViz";

export default function FractionalTrustCertificatesArticle() {
  return (
    <DerivativeDeepArticle
      data={fractionalTrustCertificatesData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={RENT_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={RENT_BLACK} /> },
        "case": { 0: <ShortExplainer spec={RENT_CASE} /> },
        "picture": { 0: <TrustCashFlowViz /> },
        "need": { 0: <ShortExplainer spec={RENT_NEED} /> },
        "names": { 0: <ShortExplainer spec={RENT_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={RENT_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={RENT_SOURCE} /> },
        "comparison": { 0: <TradingScopeTimelineViz /> },
        "limits": { 0: <ShortExplainer spec={RENT_LIMITS} /> },
      }}
    />
  );
}
