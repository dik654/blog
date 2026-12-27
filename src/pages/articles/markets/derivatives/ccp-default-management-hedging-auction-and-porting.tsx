import ShortExplainer from "@/components/viz/ShortExplainer";
import { PORT_OVERVI, PORT_BLACK, PORT_NEED, PORT_NAMES, PORT_MECHAN, PORT_SOURCE, PORT_COMPAR, PORT_LIMITS } from "./ccp-default-management-hedging-auction-and-porting/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { ccpDefaultManagementData } from "./derivative-curriculum-gaps-data";
import DefaultTracksViz from "./ccp-default-management-hedging-auction-and-porting/viz/DefaultTracksViz";
import ResidualSensitivityViz from "./ccp-default-management-hedging-auction-and-porting/viz/ResidualSensitivityViz";

export default function CcpDefaultManagementArticle() {
  return (
    <DerivativeDeepArticle
      data={ccpDefaultManagementData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={PORT_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={PORT_BLACK} /> },
        "case": { 0: <ResidualSensitivityViz /> },
        "picture": { 0: <DefaultTracksViz /> },
        "need": { 0: <ShortExplainer spec={PORT_NEED} /> },
        "names": { 0: <ShortExplainer spec={PORT_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={PORT_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={PORT_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={PORT_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={PORT_LIMITS} /> },
      }}
    />
  );
}
