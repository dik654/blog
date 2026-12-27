import ShortExplainer from "@/components/viz/ShortExplainer";
import { CCP_DATE, CCP_ROLE, CCP_WHEN, CCP_FUND, CCP_TIME, CCP_TEST, CCP_RISK } from "./clearing-margin-and-default-waterfall/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { clearingData } from "./derivative-data";
import CentralClearingViz from "./clearing-margin-and-default-waterfall/viz/CentralClearingViz";
import DefaultWaterfallViz from "./clearing-margin-and-default-waterfall/viz/DefaultWaterfallViz";
import MarginAccountViz from "./clearing-margin-and-default-waterfall/viz/MarginAccountViz";

export default function ClearingMarginArticle() {
  return (
    <DerivativeDeepArticle
      data={clearingData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CCP_DATE} /> },
        "black-box": { 0: <CentralClearingViz /> },
        "case": { 0: <MarginAccountViz /> },
        "picture": { 0: <ShortExplainer spec={CCP_ROLE} /> },
        "need": { 0: <ShortExplainer spec={CCP_WHEN} /> },
        "names": { 0: <ShortExplainer spec={CCP_FUND} /> },
        "mechanism": { 0: <ShortExplainer spec={CCP_TIME} /> },
        "source": { 0: <ShortExplainer spec={CCP_TEST} /> },
        "comparison": { 0: <DefaultWaterfallViz /> },
        "limits": { 0: <ShortExplainer spec={CCP_RISK} /> },
      }}
    />
  );
}
