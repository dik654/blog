import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST_LOOK, CHOICES, RECIPIENTS, RECONCILE } from "./viz/sectionHeads.shorts";
import ComplianceEvidenceArticle from "../compliance-evidence-article";
import ConsentNetworkViz from "./viz/ConsentNetworkViz";
import PolicyVersionReceiptViz from "./viz/PolicyVersionReceiptViz";

// Static shared-template anchors: id="overview" id="notice-consent-boundary" id="sharing-cookie-controls" id="policy-release" id="paper-pipa-policy" id="paper-privacy-standard-guideline" id="paper-pipc-behavior-data"
export default function ModernArticle() {
  return (
    <ComplianceEvidenceArticle
      article="isms-privacy-policy"
      overviewViz={<ShortExplainer spec={FIRST_LOOK} />}
      firstViz={<ShortExplainer spec={CHOICES} />}
      secondViz={<ShortExplainer spec={RECIPIENTS} />}
      releaseViz={<ShortExplainer spec={RECONCILE} />}
      vizBefore={{
        "first-2": <PolicyVersionReceiptViz />,
        "second-1": <ConsentNetworkViz />,
      }}
    />
  );
}
