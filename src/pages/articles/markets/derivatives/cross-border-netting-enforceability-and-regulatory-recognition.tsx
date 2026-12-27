import ShortExplainer from "@/components/viz/ShortExplainer";
import { NET_OVERVI, NET_BLACK, NET_PICTUR, NET_NAMES, NET_MECHAN, NET_SOURCE, NET_COMPAR, NET_LIMITS } from "./cross-border-netting-enforceability-and-regulatory-recognition/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { crossBorderNettingData } from "./derivative-jurisdiction-data";
import NetGrossExposureViz from "./cross-border-netting-enforceability-and-regulatory-recognition/viz/NetGrossExposureViz";
import TwoLayerRecognitionViz from "./cross-border-netting-enforceability-and-regulatory-recognition/viz/TwoLayerRecognitionViz";

export default function CrossBorderNettingArticle() {
  return (
    <DerivativeDeepArticle
      data={crossBorderNettingData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={NET_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={NET_BLACK} /> },
        "case": { 0: <NetGrossExposureViz /> },
        "picture": { 0: <ShortExplainer spec={NET_PICTUR} /> },
        "need": { 0: <TwoLayerRecognitionViz /> },
        "names": { 0: <ShortExplainer spec={NET_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={NET_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={NET_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={NET_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={NET_LIMITS} /> },
      }}
    />
  );
}
