import { SWAPTION_CHECK } from "./swaption-annuity-volatility-quotes-and-cube/viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CUBE_BLACK, CUBE_CASE, CUBE_PICTUR, CUBE_NEED, CUBE_NAMES, CUBE_COMPAR, CUBE_LIMITS } from "./swaption-annuity-volatility-quotes-and-cube/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { swaptionVolatilityCubeData } from "./derivative-curriculum-gaps-data";
import BachelierSpreadViz from "./swaption-annuity-volatility-quotes-and-cube/viz/BachelierSpreadViz";
import CmeSurfaceViz from "./swaption-annuity-volatility-quotes-and-cube/viz/CmeSurfaceViz";
import CubeCoordinateViz from "./swaption-annuity-volatility-quotes-and-cube/viz/CubeCoordinateViz";

export default function SwaptionVolatilityCubeArticle() {
  return (
    <DerivativeDeepArticle
      data={swaptionVolatilityCubeData}
      formulaExamples={{ mechanism: <ShortExplainer spec={SWAPTION_CHECK} /> }}
      vizBefore={{
        "overview": { 0: <CubeCoordinateViz /> },
        "black-box": { 0: <ShortExplainer spec={CUBE_BLACK} /> },
        "case": { 0: <ShortExplainer spec={CUBE_CASE} /> },
        "picture": { 0: <ShortExplainer spec={CUBE_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={CUBE_NEED} /> },
        "names": { 0: <ShortExplainer spec={CUBE_NAMES} /> },
        "mechanism": { 0: <BachelierSpreadViz /> },
        "source": { 0: <CmeSurfaceViz /> },
        "comparison": { 0: <ShortExplainer spec={CUBE_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CUBE_LIMITS} /> },
      }}
    />
  );
}
