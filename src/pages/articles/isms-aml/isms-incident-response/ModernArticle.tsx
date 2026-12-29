import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST_LOOK, INCIDENT_SCOPE, ACCEPTANCE, REVIEW } from "./viz/sectionHeads.shorts";
import IsmsOperationsArticle from "../isms-operations-article";
import ContainmentBranchViz from "./viz/ContainmentBranchViz";
import CustodyViz from "./viz/CustodyViz";
// Static audit index: id="overview" id="triage-containment" id="evidence-recovery" id="incident-release" id="paper-nist-incident-response" id="paper-kisa-isms-guide-incident"
export default function ModernIncidentResponseArticle() {
  return (
    <IsmsOperationsArticle
      article="isms-incident-response"
      overviewViz={<ShortExplainer spec={FIRST_LOOK} />}
      releaseViz={<ShortExplainer spec={REVIEW} />}
      vizBefore={{
        "first:0": <ShortExplainer spec={INCIDENT_SCOPE} />,
        "first:1": <ContainmentBranchViz />,
        "first:2": <CustodyViz />,
        "second:0": <ShortExplainer spec={ACCEPTANCE} />,
      }}
    />
  );
}
