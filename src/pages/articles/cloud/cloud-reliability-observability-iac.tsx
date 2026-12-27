import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { reliabilityObservabilityIacData } from "./systemsData";
import ManualFixOverwriteViz from "./cloud-reliability-observability-iac/viz/ManualFixOverwriteViz";
import ObservationZoomViz from "./cloud-reliability-observability-iac/viz/ObservationZoomViz";
import RecoveryTargetTimelineViz from "./cloud-reliability-observability-iac/viz/RecoveryTargetTimelineViz";
import {
  CREL_AWS_SHORT,
  CREL_AZURE_SHORT,
  CREL_LIMITS_SHORT,
  CREL_LOOP_SHORT,
  CREL_NAMES_SHORT,
  CREL_SYMPTOM_SHORT,
  CREL_TRACE_SHORT,
} from "./cloud-reliability-observability-iac/viz/sections.shorts";

export default function CloudReliabilityArticle() {
  return (
    <CloudCertificationArticle
      data={reliabilityObservabilityIacData}
      sectionLead={{
        overview: <ShortExplainer spec={CREL_SYMPTOM_SHORT} />,
        "black-box": <ShortExplainer spec={CREL_LOOP_SHORT} />,
        case: <RecoveryTargetTimelineViz />,
        picture: <ObservationZoomViz />,
        need: <ManualFixOverwriteViz />,
        names: <ShortExplainer spec={CREL_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={CREL_TRACE_SHORT} />,
        source: <ShortExplainer spec={CREL_AWS_SHORT} />,
        comparison: <ShortExplainer spec={CREL_AZURE_SHORT} />,
        limits: <ShortExplainer spec={CREL_LIMITS_SHORT} />,
      }}
    />
  );
}
