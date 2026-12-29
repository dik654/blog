import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST_LOOK, OWNERS, PURPOSE, RECONCILE } from "./viz/sectionHeads.shorts";
import AmlControlsArticle from "../aml-controls-article";

// Static shared-template anchors: id="overview" id="identity-beneficial-owner" id="risk-refresh-edd" id="cdd-release" id="paper-kofiu-cdd" id="paper-fatf-digital-id" id="paper-fsc-travel-rule"
export default function ModernArticle() {
  return (
    <AmlControlsArticle
      article="aml-cdd-deep"
      overviewViz={<ShortExplainer spec={FIRST_LOOK} />}
      firstViz={<ShortExplainer spec={OWNERS} />}
      secondViz={<ShortExplainer spec={PURPOSE} />}
      releaseViz={<ShortExplainer spec={RECONCILE} />}
    />
  );
}
