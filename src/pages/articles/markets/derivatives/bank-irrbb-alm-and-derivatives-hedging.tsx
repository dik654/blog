import ShortExplainer from "@/components/viz/ShortExplainer";
import { ALM_OVERVI, ALM_NEED, ALM_NAMES, ALM_MECHAN, ALM_COMPAR } from "./bank-irrbb-alm-and-derivatives-hedging/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { bankIrrbbAlmData } from "./derivative-professional-practice-data";
import EveNiiWindowViz from "./bank-irrbb-alm-and-derivatives-hedging/viz/EveNiiWindowViz";
import OverHedgeViz from "./bank-irrbb-alm-and-derivatives-hedging/viz/OverHedgeViz";
import RepricingGapViz from "./bank-irrbb-alm-and-derivatives-hedging/viz/RepricingGapViz";
import SupervisoryShockViz from "./bank-irrbb-alm-and-derivatives-hedging/viz/SupervisoryShockViz";
import SwapOffsetViz from "./bank-irrbb-alm-and-derivatives-hedging/viz/SwapOffsetViz";

export default function BankIrrbbAlmArticle() {
  return (
    <DerivativeDeepArticle
      data={bankIrrbbAlmData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={ALM_OVERVI} /> },
        "black-box": { 0: <EveNiiWindowViz /> },
        "case": { 0: <SwapOffsetViz /> },
        "picture": { 0: <RepricingGapViz /> },
        "need": { 0: <ShortExplainer spec={ALM_NEED} /> },
        "names": { 0: <ShortExplainer spec={ALM_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={ALM_MECHAN} /> },
        "source": { 0: <SupervisoryShockViz /> },
        "comparison": { 0: <ShortExplainer spec={ALM_COMPAR} /> },
        "limits": { 0: <OverHedgeViz /> },
      }}
    />
  );
}
