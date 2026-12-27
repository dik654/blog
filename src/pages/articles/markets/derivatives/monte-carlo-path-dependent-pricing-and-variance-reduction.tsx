import ShortExplainer from "@/components/viz/ShortExplainer";
import { MC_BLACK, MC_NAMES, MC_MECHAN, MC_SOURCE, MC_COMPAR, MC_LIMITS } from "./monte-carlo-path-dependent-pricing-and-variance-reduction/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { monteCarloData } from "./derivative-advanced-model-data";
import AntitheticPairViz from "./monte-carlo-path-dependent-pricing-and-variance-reduction/viz/AntitheticPairViz";
import AveragePathViz from "./monte-carlo-path-dependent-pricing-and-variance-reduction/viz/AveragePathViz";
import BarrierGridViz from "./monte-carlo-path-dependent-pricing-and-variance-reduction/viz/BarrierGridViz";
import LsmRegressionViz from "./monte-carlo-path-dependent-pricing-and-variance-reduction/viz/LsmRegressionViz";
import PathCountErrorViz from "./monte-carlo-path-dependent-pricing-and-variance-reduction/viz/PathCountErrorViz";

export default function MonteCarloPricingArticle() {
  return (
    <DerivativeDeepArticle
      data={monteCarloData}
      vizBefore={{
        "overview": { 0: <AveragePathViz /> },
        "black-box": { 0: <ShortExplainer spec={MC_BLACK} /> },
        "case": { 0: <AntitheticPairViz /> },
        "picture": { 0: <PathCountErrorViz /> },
        "need": { 0: <BarrierGridViz />, 2: <LsmRegressionViz /> },
        "names": { 0: <ShortExplainer spec={MC_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={MC_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={MC_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={MC_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={MC_LIMITS} /> },
      }}
    />
  );
}
