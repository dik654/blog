import { VOLATILITY_CHECK } from "./local-stochastic-volatility-jumps-and-calibration/viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VOL_OVERVI, VOL_BLACK, VOL_NEED, VOL_MECHAN, VOL_SOURCE, VOL_COMPAR, VOL_LIMITS } from "./local-stochastic-volatility-jumps-and-calibration/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { volatilityModelsData } from "./derivative-advanced-model-data";
import PutCurvatureViz from "./local-stochastic-volatility-jumps-and-calibration/viz/PutCurvatureViz";
import TailDistanceViz from "./local-stochastic-volatility-jumps-and-calibration/viz/TailDistanceViz";
import ThreePartsPathViz from "./local-stochastic-volatility-jumps-and-calibration/viz/ThreePartsPathViz";
import WingGapViz from "./local-stochastic-volatility-jumps-and-calibration/viz/WingGapViz";

export default function VolatilityModelsArticle() {
  return (
    <DerivativeDeepArticle
      data={volatilityModelsData}
      formulaExamples={{ names: <ShortExplainer spec={VOLATILITY_CHECK} /> }}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={VOL_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={VOL_BLACK} /> },
        "case": { 0: <WingGapViz />, 1: <TailDistanceViz /> },
        "picture": { 0: <ThreePartsPathViz /> },
        "need": { 0: <ShortExplainer spec={VOL_NEED} /> },
        "names": { 0: <PutCurvatureViz /> },
        "mechanism": { 0: <ShortExplainer spec={VOL_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={VOL_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={VOL_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={VOL_LIMITS} /> },
      }}
    />
  );
}
