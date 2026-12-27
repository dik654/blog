import ShortExplainer from "@/components/viz/ShortExplainer";
import { WTI_OVERVI, WTI_BLACK, WTI_CASE, WTI_NAMES, WTI_SOURCE, WTI_COMPAR, WTI_LIMITS } from "./wti-crude-oil-cushing-storage-pipeline-and-delivery/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { wtiDeliveryLedgerData } from "./derivative-applied-ledgers-data";
import DeliveryTimelineViz from "./wti-crude-oil-cushing-storage-pipeline-and-delivery/viz/DeliveryTimelineViz";
import TankUsableSpaceViz from "./wti-crude-oil-cushing-storage-pipeline-and-delivery/viz/TankUsableSpaceViz";
import TransferMethodsViz from "./wti-crude-oil-cushing-storage-pipeline-and-delivery/viz/TransferMethodsViz";

export default function WtiCrudeOilDeliveryArticle() {
  return (
    <DerivativeDeepArticle
      data={wtiDeliveryLedgerData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={WTI_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={WTI_BLACK} /> },
        "case": { 0: <ShortExplainer spec={WTI_CASE} /> },
        "picture": { 0: <TransferMethodsViz /> },
        "need": { 0: <TankUsableSpaceViz /> },
        "names": { 0: <ShortExplainer spec={WTI_NAMES} /> },
        "mechanism": { 0: <DeliveryTimelineViz /> },
        "source": { 0: <ShortExplainer spec={WTI_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={WTI_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={WTI_LIMITS} /> },
      }}
    />
  );
}
