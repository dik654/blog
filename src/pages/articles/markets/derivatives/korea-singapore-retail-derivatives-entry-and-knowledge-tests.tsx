import ShortExplainer from "@/components/viz/ShortExplainer";
import { CAR_OVERVI, CAR_BLACK, CAR_CASE, CAR_NEED, CAR_NAMES, CAR_MECHAN, CAR_SOURCE, CAR_COMPAR, CAR_LIMITS } from "./korea-singapore-retail-derivatives-entry-and-knowledge-tests/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { koreaSingaporeEntryData } from "./derivative-jurisdiction-data";
import EntryGateViz from "./korea-singapore-retail-derivatives-entry-and-knowledge-tests/viz/EntryGateViz";

export default function KoreaSingaporeRetailDerivativesEntryArticle() {
  return (
    <DerivativeDeepArticle
      data={koreaSingaporeEntryData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CAR_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={CAR_BLACK} /> },
        "case": { 0: <ShortExplainer spec={CAR_CASE} /> },
        "picture": { 0: <EntryGateViz /> },
        "need": { 0: <ShortExplainer spec={CAR_NEED} /> },
        "names": { 0: <ShortExplainer spec={CAR_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={CAR_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={CAR_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={CAR_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CAR_LIMITS} /> },
      }}
    />
  );
}
