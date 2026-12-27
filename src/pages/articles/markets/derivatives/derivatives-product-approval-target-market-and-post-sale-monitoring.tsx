import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROD_OVERVI, PROD_BLACK, PROD_PICTUR, PROD_NEED, PROD_NAMES, PROD_SOURCE, PROD_LIMITS } from "./derivatives-product-approval-target-market-and-post-sale-monitoring/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { productGovernanceData } from "./derivative-operations-and-governance-data";
import ComplaintAlertViz from "./derivatives-product-approval-target-market-and-post-sale-monitoring/viz/ComplaintAlertViz";
import MakerSellerLoopViz from "./derivatives-product-approval-target-market-and-post-sale-monitoring/viz/MakerSellerLoopViz";
import PayoffAsymmetryViz from "./derivatives-product-approval-target-market-and-post-sale-monitoring/viz/PayoffAsymmetryViz";

export default function DerivativesProductGovernanceArticle() {
  return (
    <DerivativeDeepArticle
      data={productGovernanceData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={PROD_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={PROD_BLACK} /> },
        "case": { 0: <PayoffAsymmetryViz /> },
        "picture": { 0: <ShortExplainer spec={PROD_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={PROD_NEED} /> },
        "names": { 0: <ShortExplainer spec={PROD_NAMES} /> },
        "mechanism": { 0: <ComplaintAlertViz /> },
        "source": { 0: <ShortExplainer spec={PROD_SOURCE} /> },
        "comparison": { 0: <MakerSellerLoopViz /> },
        "limits": { 0: <ShortExplainer spec={PROD_LIMITS} /> },
      }}
    />
  );
}
