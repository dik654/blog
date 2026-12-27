import ShortExplainer from "@/components/viz/ShortExplainer";
import { ZINC_OVERVI, ZINC_BLACK, ZINC_NEED, ZINC_NAMES, ZINC_MECHAN, ZINC_SOURCE, ZINC_COMPAR, ZINC_LIMITS } from "./lme-metals-warrants-quality-storage-and-load-out/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { lmeMetalWarrantData } from "./derivative-applied-ledgers-data";
import MetalAndRightTrackViz from "./lme-metals-warrants-quality-storage-and-load-out/viz/MetalAndRightTrackViz";
import StorageLoadOutLedgerViz from "./lme-metals-warrants-quality-storage-and-load-out/viz/StorageLoadOutLedgerViz";

export default function LmeMetalWarrantArticle() {
  return (
    <DerivativeDeepArticle
      data={lmeMetalWarrantData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={ZINC_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={ZINC_BLACK} /> },
        "case": { 0: <StorageLoadOutLedgerViz /> },
        "picture": { 0: <MetalAndRightTrackViz /> },
        "need": { 0: <ShortExplainer spec={ZINC_NEED} /> },
        "names": { 0: <ShortExplainer spec={ZINC_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={ZINC_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={ZINC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={ZINC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={ZINC_LIMITS} /> },
      }}
    />
  );
}
