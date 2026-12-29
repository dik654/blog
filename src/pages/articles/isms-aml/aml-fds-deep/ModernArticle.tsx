import ShortExplainer from "@/components/viz/ShortExplainer";
import { AT_NOON, ONE_CASE, LOAD, TRIAL } from "./viz/sectionHeads.shorts";
import ComplianceEvidenceArticle from "../compliance-evidence-article";
import LabelPopulationViz from "./viz/LabelPopulationViz";
import PointInTimeWindowViz from "./viz/PointInTimeWindowViz";
import QueueLoadViz from "./viz/QueueLoadViz";

// Static shared-template anchors: id="overview" id="signal-case-pipeline" id="rules-model-chain" id="fds-release" id="paper-fatf-vasp-monitoring" id="paper-kofiu-str-fds"
export default function ModernArticle() {
  return (
    <ComplianceEvidenceArticle
      article="aml-fds-deep"
      overviewViz={<ShortExplainer spec={AT_NOON} />}
      firstViz={<ShortExplainer spec={ONE_CASE} />}
      secondViz={<ShortExplainer spec={LOAD} />}
      releaseViz={<ShortExplainer spec={TRIAL} />}
      vizBefore={{
        "first-1": <PointInTimeWindowViz />,
        "second-1": <LabelPopulationViz />,
        "second-2": <QueueLoadViz />,
      }}
    />
  );
}
