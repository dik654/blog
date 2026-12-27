import CloudCertificationArticle from "./CloudCertificationArticle";
import { azureAz900Data } from "./azureData";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ConnectionPathViz from "./azure-az900-fast-study/viz/ConnectionPathViz";
import ScopeReachViz from "./azure-az900-fast-study/viz/ScopeReachViz";
import {
  AZ900_BOUNDS_SHORT,
  AZ900_CASE_SHORT,
  AZ900_COMPARE_SHORT,
  AZ900_GUIDE_SHORT,
  AZ900_NAMES_SHORT,
  AZ900_NEXT_SHORT,
  AZ900_SOLVE_SHORT,
  AZ900_START_SHORT,
  AZ900_TOOLS_SHORT,
} from "./azure-az900-fast-study/viz/sections.shorts";

export default function AzureAz900Article() {
  return (
    <CloudCertificationArticle
      data={azureAz900Data}
      sectionLead={{
        overview: <ShortExplainer spec={AZ900_START_SHORT} />,
        "black-box": <ShortExplainer spec={AZ900_BOUNDS_SHORT} />,
        case: <ShortExplainer spec={AZ900_CASE_SHORT} />,
        picture: <ScopeReachViz />,
        need: <ShortExplainer spec={AZ900_TOOLS_SHORT} />,
        names: <ShortExplainer spec={AZ900_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={AZ900_SOLVE_SHORT} />,
        source: <ShortExplainer spec={AZ900_GUIDE_SHORT} />,
        comparison: <ShortExplainer spec={AZ900_COMPARE_SHORT} />,
        limits: <ShortExplainer spec={AZ900_NEXT_SHORT} />,
      }}
      paragraphLead={{ comparison: { 1: <ConnectionPathViz /> } }}
    />
  );
}
