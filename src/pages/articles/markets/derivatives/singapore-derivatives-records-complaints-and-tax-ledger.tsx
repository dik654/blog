import ShortExplainer from "@/components/viz/ShortExplainer";
import { SGREC_OVERVI, SGREC_BLACK, SGREC_NEED, SGREC_NAMES, SGREC_MECHAN, SGREC_SOURCE, SGREC_COMPAR, SGREC_LIMITS } from "./singapore-derivatives-records-complaints-and-tax-ledger/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { singaporeDerivativesAftercareData } from "./derivative-applied-ledgers-data";
import IdLinkMapViz from "./singapore-derivatives-records-complaints-and-tax-ledger/viz/IdLinkMapViz";
import TwoClocksViz from "./singapore-derivatives-records-complaints-and-tax-ledger/viz/TwoClocksViz";

export default function SingaporeDerivativesAftercareArticle() {
  return (
    <DerivativeDeepArticle
      data={singaporeDerivativesAftercareData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={SGREC_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={SGREC_BLACK} /> },
        "case": { 0: <TwoClocksViz /> },
        "picture": { 0: <IdLinkMapViz /> },
        "need": { 0: <ShortExplainer spec={SGREC_NEED} /> },
        "names": { 0: <ShortExplainer spec={SGREC_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={SGREC_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={SGREC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={SGREC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={SGREC_LIMITS} /> },
      }}
    />
  );
}
