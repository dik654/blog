import ShortExplainer from "@/components/viz/ShortExplainer";
import { WORK, RETRY } from "./viz/sectionHeads.shorts";
import PlatformTeeArticle from "../platform-tee-article";
import PhalaInvokeFlowViz from "./viz/PhalaInvokeFlowViz";
import PhalaKeyScopeViz from "./viz/PhalaKeyScopeViz";

export default function ModernPhalaArticle() {
  const slots = {
    beforeOverview: <ShortExplainer spec={WORK} />,
    beforeSequence: <PhalaInvokeFlowViz />,
    beforeFormula: <PhalaKeyScopeViz />,
    beforeRelease: <ShortExplainer spec={RETRY} />,
  };
  return (
    <PlatformTeeArticle platform="phala" slots={slots} />
  );
}
