import ShortExplainer from "@/components/viz/ShortExplainer";
import { CORN_OVERVI, CORN_BLACK, CORN_CASE, CORN_NAMES, CORN_MECHAN, CORN_COMPAR, CORN_LIMITS } from "./commodity-grades-location-basis-and-physical-delivery/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { commodityDeliveryData } from "./derivative-specialized-market-gaps-data";
import BasisLadderViz from "./commodity-grades-location-basis-and-physical-delivery/viz/BasisLadderViz";
import DeliveryLanesViz from "./commodity-grades-location-basis-and-physical-delivery/viz/DeliveryLanesViz";
import RuleLookupViz from "./commodity-grades-location-basis-and-physical-delivery/viz/RuleLookupViz";

export default function CommodityDeliveryArticle() {
  return (
    <DerivativeDeepArticle
      data={commodityDeliveryData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CORN_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={CORN_BLACK} /> },
        "case": { 0: <ShortExplainer spec={CORN_CASE} /> },
        "picture": { 0: <DeliveryLanesViz /> },
        "need": { 0: <BasisLadderViz /> },
        "names": { 0: <ShortExplainer spec={CORN_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={CORN_MECHAN} /> },
        "source": { 0: <RuleLookupViz /> },
        "comparison": { 0: <ShortExplainer spec={CORN_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CORN_LIMITS} /> },
      }}
    />
  );
}
