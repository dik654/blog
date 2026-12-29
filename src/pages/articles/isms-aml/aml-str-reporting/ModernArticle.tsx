import ShortExplainer from "@/components/viz/ShortExplainer";
import { HANDOVER, STATEMENT, SENDING, ACCESS } from "./viz/sectionHeads.shorts";
import AmlControlsArticle from "../aml-controls-article";

// Static shared-template anchors: id="overview" id="alert-case-decision" id="report-evidence-confidentiality" id="str-release" id="paper-kofiu-str" id="paper-kofiu-str-law"
export default function ModernArticle() {
  return (
    <AmlControlsArticle
      article="aml-str-reporting"
      overviewViz={<ShortExplainer spec={HANDOVER} />}
      firstViz={<ShortExplainer spec={STATEMENT} />}
      secondViz={<ShortExplainer spec={SENDING} />}
      releaseViz={<ShortExplainer spec={ACCESS} />}
    />
  );
}
