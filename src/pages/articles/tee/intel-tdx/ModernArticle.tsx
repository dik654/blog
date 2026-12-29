import ShortExplainer from "@/components/viz/ShortExplainer";
import { DOMAIN, ADDRESS, CLOSING } from "./viz/sectionHeads.shorts";
import VendorTeeArticle from "../vendor-tee-article";
import CommitOrderViz from "./viz/CommitOrderViz";
import MeasurementTimelineViz from "./viz/MeasurementTimelineViz";

export default function ModernIntelTdxArticle() {
  const sections = {
    overviewViz: <ShortExplainer spec={DOMAIN} />,
    architectureViz: <ShortExplainer spec={ADDRESS} />,
    releaseViz: <ShortExplainer spec={CLOSING} />,
  };
  return (
    <VendorTeeArticle
      vendor="intel-tdx"
      {...sections}
      lifecycleViz={<CommitOrderViz />}
      measurementViz={<MeasurementTimelineViz />}
    />
  );
}
