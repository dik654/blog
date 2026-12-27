import ShortExplainer from "@/components/viz/ShortExplainer";
import { DEBT_OVERVI, DEBT_BLACK, DEBT_PICTUR, DEBT_NEED, DEBT_MECHAN, DEBT_COMPAR, DEBT_LIMITS } from "./credit-tranche-base-correlation-and-default-auction/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { creditTrancheAuctionData } from "./derivative-specialized-market-gaps-data";
import BaseTrancheNestViz from "./credit-tranche-base-correlation-and-default-auction/viz/BaseTrancheNestViz";
import CommonFactorDefaultViz from "./credit-tranche-base-correlation-and-default-auction/viz/CommonFactorDefaultViz";
import TrancheFillViz from "./credit-tranche-base-correlation-and-default-auction/viz/TrancheFillViz";

export default function CreditTrancheAuctionArticle() {
  return (
    <DerivativeDeepArticle
      data={creditTrancheAuctionData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={DEBT_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={DEBT_BLACK} /> },
        "case": { 0: <TrancheFillViz /> },
        "picture": { 0: <ShortExplainer spec={DEBT_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={DEBT_NEED} /> },
        "names": { 0: <CommonFactorDefaultViz /> },
        "mechanism": { 0: <ShortExplainer spec={DEBT_MECHAN} /> },
        "source": { 0: <BaseTrancheNestViz /> },
        "comparison": { 0: <ShortExplainer spec={DEBT_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={DEBT_LIMITS} /> },
      }}
    />
  );
}
