import ShortExplainer from "@/components/viz/ShortExplainer";
import { BATCH, FAILURE } from "./viz/sectionHeads.shorts";
import PlatformTeeArticle from "../platform-tee-article";
import OasisCommitmentCompareViz from "./viz/OasisCommitmentCompareViz";
import OasisReceiptFlowViz from "./viz/OasisReceiptFlowViz";

export default function ModernOasisArticle() {
  const slots = {
    beforeOverview: <ShortExplainer spec={BATCH} />,
    beforeSequence: <OasisReceiptFlowViz />,
    beforeFormula: <OasisCommitmentCompareViz />,
    beforeRelease: <ShortExplainer spec={FAILURE} />,
  };
  return (
    <PlatformTeeArticle platform="oasis" slots={slots} />
  );
}
