import ShortExplainer from "@/components/viz/ShortExplainer";
import { HAZ_OVERVI, HAZ_CASE, HAZ_NAMES, HAZ_MECHAN, HAZ_SOURCE, HAZ_COMPAR } from "./hazard-rate-curve-recovery-and-credit-correlation/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { creditIntensityData } from "./derivative-advanced-model-data";
import BootstrapViz from "./hazard-rate-curve-recovery-and-credit-correlation/viz/BootstrapViz";
import JointDefaultGridViz from "./hazard-rate-curve-recovery-and-credit-correlation/viz/JointDefaultGridViz";
import PremiumTimelineViz from "./hazard-rate-curve-recovery-and-credit-correlation/viz/PremiumTimelineViz";
import RecoveryTradeoffViz from "./hazard-rate-curve-recovery-and-credit-correlation/viz/RecoveryTradeoffViz";

export default function CreditIntensityArticle() {
  return (
    <DerivativeDeepArticle
      data={creditIntensityData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={HAZ_OVERVI} /> },
        "black-box": { 0: <PremiumTimelineViz /> },
        "case": { 0: <ShortExplainer spec={HAZ_CASE} /> },
        "picture": { 0: <JointDefaultGridViz /> },
        "need": { 0: <BootstrapViz /> },
        "names": { 0: <ShortExplainer spec={HAZ_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={HAZ_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={HAZ_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={HAZ_COMPAR} /> },
        "limits": { 0: <RecoveryTradeoffViz /> },
      }}
    />
  );
}
