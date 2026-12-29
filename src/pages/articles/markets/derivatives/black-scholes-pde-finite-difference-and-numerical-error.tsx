import { GRID_CHECK } from "./black-scholes-pde-finite-difference-and-numerical-error/viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GRID_OVERVI, GRID_BLACK, GRID_NEED, GRID_MECHAN, GRID_SOURCE, GRID_COMPAR, GRID_LIMITS } from "./black-scholes-pde-finite-difference-and-numerical-error/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { finiteDifferenceData } from "./derivative-advanced-model-data";
import CurvatureStepViz from "./black-scholes-pde-finite-difference-and-numerical-error/viz/CurvatureStepViz";
import GridSpreadViz from "./black-scholes-pde-finite-difference-and-numerical-error/viz/GridSpreadViz";
import StabilityWeightsViz from "./black-scholes-pde-finite-difference-and-numerical-error/viz/StabilityWeightsViz";

export default function FiniteDifferencePricingArticle() {
  return (
    <DerivativeDeepArticle
      data={finiteDifferenceData}
      formulaExamples={{ names: <ShortExplainer spec={GRID_CHECK} /> }}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={GRID_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={GRID_BLACK} /> },
        "case": { 0: <CurvatureStepViz /> },
        "picture": { 0: <GridSpreadViz /> },
        "need": { 0: <ShortExplainer spec={GRID_NEED} /> },
        "names": { 0: <StabilityWeightsViz /> },
        "mechanism": { 0: <ShortExplainer spec={GRID_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={GRID_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={GRID_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={GRID_LIMITS} /> },
      }}
    />
  );
}
