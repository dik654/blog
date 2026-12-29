import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST_LOOK, DEADLINE, COPIES, RECONCILE } from "./viz/sectionHeads.shorts";
import ComplianceEvidenceArticle from "../compliance-evidence-article";
import DeletionFanoutViz from "./viz/DeletionFanoutViz";
import HoldDeadlineTimelineViz from "./viz/HoldDeadlineTimelineViz";
import RestoreTombstoneViz from "./viz/RestoreTombstoneViz";

// Static shared-template anchors: id="overview" id="purpose-retention-ledger" id="deletion-derived-data" id="lifecycle-release" id="paper-pipa-lifecycle" id="paper-kisa-privacy-lifecycle"
export default function ModernArticle() {
  return (
    <ComplianceEvidenceArticle
      article="isms-privacy-lifecycle"
      overviewViz={<ShortExplainer spec={FIRST_LOOK} />}
      firstViz={<ShortExplainer spec={DEADLINE} />}
      secondViz={<ShortExplainer spec={COPIES} />}
      releaseViz={<ShortExplainer spec={RECONCILE} />}
      vizBefore={{
        "first-1": <HoldDeadlineTimelineViz />,
        "second-1": <DeletionFanoutViz />,
        "second-2": <RestoreTombstoneViz />,
      }}
    />
  );
}
