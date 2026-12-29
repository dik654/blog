import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST_LOOK, EFFECT, INDEPENDENT, RECONCILE } from "./viz/sectionHeads.shorts";
import AmlControlsArticle from "../aml-controls-article";

// Static shared-template anchors: id="overview" id="risk-model-input" id="proportional-controls" id="rba-release" id="paper-fatf-rba-recommendation" id="paper-fatf-rba-banking"
export default function ModernArticle() {
  return (
    <AmlControlsArticle
      article="aml-rba-deep"
      overviewViz={<ShortExplainer spec={FIRST_LOOK} />}
      firstViz={<ShortExplainer spec={EFFECT} />}
      secondViz={<ShortExplainer spec={INDEPENDENT} />}
      releaseViz={<ShortExplainer spec={RECONCILE} />}
    />
  );
}
