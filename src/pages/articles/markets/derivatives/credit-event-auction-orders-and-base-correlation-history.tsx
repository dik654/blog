import ShortExplainer from "@/components/viz/ShortExplainer";
import { AUC_OVERVI, AUC_BLACK, AUC_CASE, AUC_NEED, AUC_MECHAN, AUC_SOURCE, AUC_COMPAR, AUC_LIMITS } from "./credit-event-auction-orders-and-base-correlation-history/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { creditAuctionHistoryData } from "./derivative-applied-ledgers-data";
import AuctionLadderViz from "./credit-event-auction-orders-and-base-correlation-history/viz/AuctionLadderViz";
import BaseTrancheNestViz from "./credit-event-auction-orders-and-base-correlation-history/viz/BaseTrancheNestViz";

export default function CreditEventAuctionHistoryArticle() {
  return (
    <DerivativeDeepArticle
      data={creditAuctionHistoryData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={AUC_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={AUC_BLACK} /> },
        "case": { 0: <ShortExplainer spec={AUC_CASE} /> },
        "picture": { 0: <AuctionLadderViz /> },
        "need": { 0: <ShortExplainer spec={AUC_NEED} /> },
        "names": { 0: <BaseTrancheNestViz /> },
        "mechanism": { 0: <ShortExplainer spec={AUC_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={AUC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={AUC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={AUC_LIMITS} /> },
      }}
    />
  );
}
