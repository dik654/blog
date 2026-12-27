import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOOK_OVERVI, BOOK_BLACK, BOOK_CASE, BOOK_NAMES, BOOK_MECHAN, BOOK_SOURCE, BOOK_COMPAR, BOOK_LIMITS } from "./us-uk-derivatives-tax-mark-to-market-and-accounting-link/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { usUkDerivativesTaxData } from "./derivative-specialized-market-gaps-data";
import HedgeTimingViz from "./us-uk-derivatives-tax-mark-to-market-and-accounting-link/viz/HedgeTimingViz";
import TwoLedgerPathViz from "./us-uk-derivatives-tax-mark-to-market-and-accounting-link/viz/TwoLedgerPathViz";

export default function UsUkDerivativesTaxArticle() {
  return (
    <DerivativeDeepArticle
      data={usUkDerivativesTaxData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={BOOK_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={BOOK_BLACK} /> },
        "case": { 0: <ShortExplainer spec={BOOK_CASE} /> },
        "picture": { 0: <TwoLedgerPathViz /> },
        "need": { 0: <HedgeTimingViz /> },
        "names": { 0: <ShortExplainer spec={BOOK_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={BOOK_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={BOOK_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={BOOK_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={BOOK_LIMITS} /> },
      }}
    />
  );
}
