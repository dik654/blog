import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { azureAz104Data } from "./azureData";
import AvailabilityPlacementViz from "./azure-az104-fast-study/viz/AvailabilityPlacementViz";
import DnsPathViz from "./azure-az104-fast-study/viz/DnsPathViz";
import RoleScopeViz from "./azure-az104-fast-study/viz/RoleScopeViz";
import {
  AZ104_AREAS,
  AZ104_BLACKBOX,
  AZ104_DIAGNOSE,
  AZ104_GUIDE,
  AZ104_OVERVIEW,
  AZ104_TOOLS,
  AZ104_WEEKS,
} from "./azure-az104-fast-study/viz/section-flows.shorts";

export default function AzureAz104Article() {
  return (
    <CloudCertificationArticle
      data={azureAz104Data}
      sectionLead={{
        overview: <ShortExplainer spec={AZ104_OVERVIEW} />,
        "black-box": <ShortExplainer spec={AZ104_BLACKBOX} />,
        case: <RoleScopeViz />,
        picture: <DnsPathViz />,
        need: <ShortExplainer spec={AZ104_TOOLS} />,
        names: <ShortExplainer spec={AZ104_AREAS} />,
        mechanism: <ShortExplainer spec={AZ104_DIAGNOSE} />,
        source: <ShortExplainer spec={AZ104_GUIDE} />,
        comparison: <AvailabilityPlacementViz />,
        limits: <ShortExplainer spec={AZ104_WEEKS} />,
      }}
    />
  );
}
