import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST_LOOK, HANDOFF, DECISIONS, RECONCILE } from "./viz/sectionHeads.shorts";
import AmlControlsArticle from "../aml-controls-article";

// Static shared-template anchors: id="overview" id="aml-control-system" id="cdd-monitor-str" id="aml-release" id="paper-fatf-recommendations-aml" id="paper-kofiu-aml-laws"
export default function ModernArticle() {
  return (
    <AmlControlsArticle
      article="aml-compliance"
      overviewViz={<ShortExplainer spec={FIRST_LOOK} />}
      firstViz={<ShortExplainer spec={HANDOFF} />}
      secondViz={<ShortExplainer spec={DECISIONS} />}
      releaseViz={<ShortExplainer spec={RECONCILE} />}
    />
  );
}
