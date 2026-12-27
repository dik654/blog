import ShortExplainer from "@/components/viz/ShortExplainer";
import { SKEW_OVERVI, SKEW_BLACK, SKEW_NAMES, SKEW_SOURCE, SKEW_COMPAR, SKEW_LIMITS } from "./implied-volatility-surface-skew-and-smile/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { volatilitySurfaceData } from "./derivative-model-data";
import MoneynessShiftViz from "./implied-volatility-surface-skew-and-smile/viz/MoneynessShiftViz";
import SmileSkewViz from "./implied-volatility-surface-skew-and-smile/viz/SmileSkewViz";
import SurfaceGridViz from "./implied-volatility-surface-skew-and-smile/viz/SurfaceGridViz";
import SurfaceShockShapesViz from "./implied-volatility-surface-skew-and-smile/viz/SurfaceShockShapesViz";
import WingShockViz from "./implied-volatility-surface-skew-and-smile/viz/WingShockViz";

export default function ImpliedVolatilitySurfaceArticle() {
  return (
    <DerivativeDeepArticle
      data={volatilitySurfaceData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={SKEW_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={SKEW_BLACK} /> },
        "case": { 0: <SmileSkewViz /> },
        "picture": { 0: <SurfaceGridViz />, 1: <MoneynessShiftViz /> },
        "need": { 0: <WingShockViz /> },
        "names": { 0: <ShortExplainer spec={SKEW_NAMES} /> },
        "mechanism": { 0: <SurfaceShockShapesViz /> },
        "source": { 0: <ShortExplainer spec={SKEW_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={SKEW_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={SKEW_LIMITS} /> },
      }}
    />
  );
}
