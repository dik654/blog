import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOKEN, DECISION, RETRY } from "./viz/sectionHeads.shorts";
import PlatformTeeArticle from "../platform-tee-article";
import OpteeRequestPathViz from "./viz/OpteeRequestPathViz";

export default function ModernOpTeeArticle() {
  const slots = {
    beforeOverview: <ShortExplainer spec={TOKEN} />,
    beforeSequence: <OpteeRequestPathViz />,
    beforeFormula: <ShortExplainer spec={DECISION} />,
    beforeRelease: <ShortExplainer spec={RETRY} />,
  };
  return (
    <PlatformTeeArticle platform="op-tee" slots={slots} />
  );
}
