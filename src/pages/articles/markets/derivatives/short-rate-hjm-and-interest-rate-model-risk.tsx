import { RATE_CHECK } from "./short-rate-hjm-and-interest-rate-model-risk/viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HJM_BLACK, HJM_NEED, HJM_NAMES, HJM_MECHAN, HJM_SOURCE, HJM_COMPAR, HJM_LIMITS } from "./short-rate-hjm-and-interest-rate-model-risk/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { interestRateModelsData } from "./derivative-advanced-model-data";
import CurveModelsViz from "./short-rate-hjm-and-interest-rate-model-risk/viz/CurveModelsViz";
import HjmDriftViz from "./short-rate-hjm-and-interest-rate-model-risk/viz/HjmDriftViz";
import VasicekDayViz from "./short-rate-hjm-and-interest-rate-model-risk/viz/VasicekDayViz";

export default function InterestRateModelsArticle() {
  return (
    <DerivativeDeepArticle
      data={interestRateModelsData}
      formulaExamples={{ names: <ShortExplainer spec={RATE_CHECK} /> }}
      vizBefore={{
        "overview": { 0: <VasicekDayViz /> },
        "black-box": { 0: <ShortExplainer spec={HJM_BLACK} /> },
        "case": { 0: <HjmDriftViz /> },
        "picture": { 0: <CurveModelsViz /> },
        "need": { 0: <ShortExplainer spec={HJM_NEED} /> },
        "names": { 0: <ShortExplainer spec={HJM_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={HJM_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={HJM_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={HJM_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={HJM_LIMITS} /> },
      }}
    />
  );
}
