import ShortExplainer from "@/components/viz/ShortExplainer";
import PlatformTeeArticle from "../platform-tee-article";
import KeyContextViz from "./viz/KeyContextViz";
import { DEPLOYMENT, REQUEST, RECEIPT } from "./viz/sectionHeads.shorts";

export default function ModernDstackArticle() {
  return (
    <PlatformTeeArticle
      platform="dstack"
      slots={{
        beforeOverview: <ShortExplainer spec={DEPLOYMENT} />,
        beforeSequence: <ShortExplainer spec={REQUEST} />,
        beforeFormula: <KeyContextViz />,
        beforeRelease: <ShortExplainer spec={RECEIPT} />,
      }}
    />
  );
}
