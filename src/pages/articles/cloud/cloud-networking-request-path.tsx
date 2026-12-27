import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { networkingRequestPathData } from "./systemsData";
import InOutPathMapViz from "./cloud-networking-request-path/viz/InOutPathMapViz";
import PrivateEndpointDnsViz from "./cloud-networking-request-path/viz/PrivateEndpointDnsViz";
import StatefulVsStatelessViz from "./cloud-networking-request-path/viz/StatefulVsStatelessViz";
import {
  CNET_AWS_SHORT,
  CNET_AZURE_SHORT,
  CNET_GATES_SHORT,
  CNET_LIMITS_SHORT,
  CNET_NAMES_SHORT,
  CNET_SPLIT_SHORT,
  CNET_SYMPTOM_SHORT,
  CNET_TRACE_SHORT,
} from "./cloud-networking-request-path/viz/sections.shorts";

export default function CloudNetworkingArticle() {
  return (
    <CloudCertificationArticle
      data={networkingRequestPathData}
      sectionLead={{
        overview: <ShortExplainer spec={CNET_SYMPTOM_SHORT} />,
        "black-box": <ShortExplainer spec={CNET_GATES_SHORT} />,
        case: <ShortExplainer spec={CNET_SPLIT_SHORT} />,
        picture: <InOutPathMapViz />,
        need: <StatefulVsStatelessViz />,
        names: <ShortExplainer spec={CNET_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={CNET_TRACE_SHORT} />,
        source: <ShortExplainer spec={CNET_AWS_SHORT} />,
        comparison: <ShortExplainer spec={CNET_AZURE_SHORT} />,
        limits: <ShortExplainer spec={CNET_LIMITS_SHORT} />,
      }}
      paragraphLead={{ comparison: { 1: <PrivateEndpointDnsViz /> } }}
    />
  );
}
