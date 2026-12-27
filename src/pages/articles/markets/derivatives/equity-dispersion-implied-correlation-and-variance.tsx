import ShortExplainer from "@/components/viz/ShortExplainer";
import { CORR_OVERVI, CORR_BLACK, CORR_NEED, CORR_NAMES, CORR_MECHAN, CORR_COMPAR, CORR_LIMITS } from "./equity-dispersion-implied-correlation-and-variance/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { equityDispersionData } from "./derivative-specialized-market-gaps-data";
import IndexVarianceGridViz from "./equity-dispersion-implied-correlation-and-variance/viz/IndexVarianceGridViz";
import IndexArrowViz from "./equity-dispersion-implied-correlation-and-variance/viz/IndexArrowViz";
import ImpliedCorrelationBackoutViz from "./equity-dispersion-implied-correlation-and-variance/viz/ImpliedCorrelationBackoutViz";

export default function EquityDispersionArticle() {
  return (
    <DerivativeDeepArticle
      data={equityDispersionData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CORR_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={CORR_BLACK} /> },
        "case": { 0: <IndexVarianceGridViz /> },
        "picture": { 0: <IndexArrowViz /> },
        "need": { 0: <ShortExplainer spec={CORR_NEED} /> },
        "names": { 0: <ShortExplainer spec={CORR_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={CORR_MECHAN} /> },
        "source": { 0: <ImpliedCorrelationBackoutViz /> },
        "comparison": { 0: <ShortExplainer spec={CORR_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CORR_LIMITS} /> },
      }}
    />
  );
}
