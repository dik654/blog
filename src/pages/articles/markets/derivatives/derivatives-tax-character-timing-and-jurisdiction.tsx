import ShortExplainer from "@/components/viz/ShortExplainer";
import { TAX_OVERVI, TAX_BLACK, TAX_CASE, TAX_PICTUR, TAX_NAMES, TAX_MECHAN, TAX_LIMITS } from "./derivatives-tax-character-timing-and-jurisdiction/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { derivativesTaxData } from "./derivative-professional-practice-data";
import HedgeTimingViz from "./derivatives-tax-character-timing-and-jurisdiction/viz/HedgeTimingViz";
import KoreaLedgerViz from "./derivatives-tax-character-timing-and-jurisdiction/viz/KoreaLedgerViz";
import YearEndMarkViz from "./derivatives-tax-character-timing-and-jurisdiction/viz/YearEndMarkViz";

export default function DerivativesTaxArticle() {
  return (
    <DerivativeDeepArticle
      data={derivativesTaxData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={TAX_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={TAX_BLACK} /> },
        "case": { 0: <ShortExplainer spec={TAX_CASE} /> },
        "picture": { 0: <ShortExplainer spec={TAX_PICTUR} /> },
        "need": { 0: <HedgeTimingViz /> },
        "names": { 0: <ShortExplainer spec={TAX_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={TAX_MECHAN} /> },
        "source": { 0: <KoreaLedgerViz /> },
        "comparison": { 0: <YearEndMarkViz /> },
        "limits": { 0: <ShortExplainer spec={TAX_LIMITS} /> },
      }}
    />
  );
}
