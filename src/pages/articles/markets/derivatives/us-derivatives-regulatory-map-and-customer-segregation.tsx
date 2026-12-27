import ShortExplainer from "@/components/viz/ShortExplainer";
import { FCM_OVERVI, FCM_BLACK, FCM_NAMES, FCM_MECHAN, FCM_SOURCE, FCM_COMPAR, FCM_LIMITS } from "./us-derivatives-regulatory-map-and-customer-segregation/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { usRegulatoryMapData } from "./derivative-jurisdiction-data";
import LegalEntityViz from "./us-derivatives-regulatory-map-and-customer-segregation/viz/LegalEntityViz";
import RegulatorRouteViz from "./us-derivatives-regulatory-map-and-customer-segregation/viz/RegulatorRouteViz";
import SegregatedHundredViz from "./us-derivatives-regulatory-map-and-customer-segregation/viz/SegregatedHundredViz";

export default function UsDerivativesRegulatoryMapArticle() {
  return (
    <DerivativeDeepArticle
      data={usRegulatoryMapData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={FCM_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={FCM_BLACK} /> },
        "case": { 0: <SegregatedHundredViz /> },
        "picture": { 0: <RegulatorRouteViz /> },
        "need": { 0: <LegalEntityViz /> },
        "names": { 0: <ShortExplainer spec={FCM_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={FCM_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={FCM_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={FCM_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={FCM_LIMITS} /> },
      }}
    />
  );
}
