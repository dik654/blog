import CloudCertificationArticle from "./CloudCertificationArticle";
import { identityHierarchyData } from "./commonData";
import ScopeTreeViz from "./cloud-identity-access-hierarchy/viz/ScopeTreeViz";
import DecisionGateViz from "./cloud-identity-access-hierarchy/viz/DecisionGateViz";
import AzureOverlayViz from "./cloud-identity-access-hierarchy/viz/AzureOverlayViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  CID_OVERVIEW,
  CID_GATES,
  CID_CASE,
  CID_NEED,
  CID_NAMES,
  CID_SOURCE,
  CID_LIMITS,
} from "./cloud-identity-access-hierarchy/viz/sections.shorts";

export default function CloudIdentityArticle() {
  return (
    <CloudCertificationArticle
      data={identityHierarchyData}
      sectionLead={{
        overview: <ShortExplainer spec={CID_OVERVIEW} />,
        "black-box": <ShortExplainer spec={CID_GATES} />,
        case: <ShortExplainer spec={CID_CASE} />,
        picture: <ScopeTreeViz />,
        need: <ShortExplainer spec={CID_NEED} />,
        names: <ShortExplainer spec={CID_NAMES} />,
        mechanism: <DecisionGateViz />,
        source: <ShortExplainer spec={CID_SOURCE} />,
        comparison: <AzureOverlayViz />,
        limits: <ShortExplainer spec={CID_LIMITS} />,
      }}
    />
  );
}
