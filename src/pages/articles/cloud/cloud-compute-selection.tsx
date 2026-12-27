import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { computeSelectionData } from "./systemsData";
import PeakConcurrencyViz from "./cloud-compute-selection/viz/PeakConcurrencyViz";
import StateOutsideViz from "./cloud-compute-selection/viz/StateOutsideViz";
import {
  CSEL_AWS_SHORT,
  CSEL_AZURE_SHORT,
  CSEL_CONTROL_SHORT,
  CSEL_FILTER_SHORT,
  CSEL_LIMITS_SHORT,
  CSEL_NAMES_SHORT,
  CSEL_SHAPES_SHORT,
  CSEL_SYMPTOM_SHORT,
} from "./cloud-compute-selection/viz/sections.shorts";

export default function CloudComputeSelectionArticle() {
  return (
    <CloudCertificationArticle
      data={computeSelectionData}
      sectionLead={{
        overview: <ShortExplainer spec={CSEL_SYMPTOM_SHORT} />,
        "black-box": <ShortExplainer spec={CSEL_SHAPES_SHORT} />,
        case: <PeakConcurrencyViz />,
        picture: <ShortExplainer spec={CSEL_CONTROL_SHORT} />,
        need: <StateOutsideViz />,
        names: <ShortExplainer spec={CSEL_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={CSEL_FILTER_SHORT} />,
        source: <ShortExplainer spec={CSEL_AWS_SHORT} />,
        comparison: <ShortExplainer spec={CSEL_AZURE_SHORT} />,
        limits: <ShortExplainer spec={CSEL_LIMITS_SHORT} />,
      }}
    />
  );
}
