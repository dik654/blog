import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import { commissioningAcceptanceData } from "./ai-infrastructure-study/data";
import NcclScaleOutViz from "./ai-infrastructure-commissioning-acceptance/viz/NcclScaleOutViz";
import {
  ACC_BAR_SHORT,
  ACC_COUNT_SHORT,
  ACC_CSAP_SHORT,
  ACC_GATES_SHORT,
  ACC_NAMES_SHORT,
  ACC_OVERVIEW_SHORT,
  ACC_SOAK_SHORT,
  ACC_STEPS_SHORT,
  ACC_TRACE_SHORT,
} from "./ai-infrastructure-commissioning-acceptance/viz/sections.shorts";

export default function CommissioningAcceptanceArticle() {
  return (
    <CloudCertificationArticle
      data={commissioningAcceptanceData}
      sectionLead={{
        overview: <ShortExplainer spec={ACC_OVERVIEW_SHORT} />,
        "black-box": <ShortExplainer spec={ACC_TRACE_SHORT} />,
        case: <ShortExplainer spec={ACC_COUNT_SHORT} />,
        picture: <ShortExplainer spec={ACC_GATES_SHORT} />,
        need: <ShortExplainer spec={ACC_BAR_SHORT} />,
        names: <ShortExplainer spec={ACC_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={ACC_STEPS_SHORT} />,
        source: <NcclScaleOutViz />,
        comparison: <ShortExplainer spec={ACC_CSAP_SHORT} />,
        limits: <ShortExplainer spec={ACC_SOAK_SHORT} />,
      }}
    />
  );
}
