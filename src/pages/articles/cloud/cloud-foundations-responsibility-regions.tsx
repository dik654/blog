import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { cloudFoundationsData } from "./commonData";
import CapacitySlotsViz from "./cloud-foundations-responsibility-regions/viz/CapacitySlotsViz";
import FailureScopeViz from "./cloud-foundations-responsibility-regions/viz/FailureScopeViz";
import ResponsibilityLineViz from "./cloud-foundations-responsibility-regions/viz/ResponsibilityLineViz";
import {
  CF_COMPARE,
  CF_CONTRACT,
  CF_LIMITS,
  CF_MECHANISM,
  CF_NAMES,
  CF_OVERVIEW,
  CF_SOURCE,
} from "./cloud-foundations-responsibility-regions/viz/section-flows.shorts";

export default function CloudFoundationsArticle() {
  return (
    <CloudCertificationArticle
      data={cloudFoundationsData}
      sectionLead={{
        overview: <ShortExplainer spec={CF_OVERVIEW} />,
        "black-box": <ShortExplainer spec={CF_CONTRACT} />,
        case: <CapacitySlotsViz />,
        picture: <FailureScopeViz />,
        need: <ResponsibilityLineViz />,
        names: <ShortExplainer spec={CF_NAMES} />,
        mechanism: <ShortExplainer spec={CF_MECHANISM} />,
        source: <ShortExplainer spec={CF_SOURCE} />,
        comparison: <ShortExplainer spec={CF_COMPARE} />,
        limits: <ShortExplainer spec={CF_LIMITS} />,
      }}
    />
  );
}
