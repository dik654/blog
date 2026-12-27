import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { azureArchitectDevopsData } from "./azureData";
import CanaryStepViz from "./azure-architect-devops-paths/viz/CanaryStepViz";
import ExpertPrereqMapViz from "./azure-architect-devops-paths/viz/ExpertPrereqMapViz";
import TwoRegionsOneDeployViz from "./azure-architect-devops-paths/viz/TwoRegionsOneDeployViz";
import {
  AP_CASE,
  AP_ENTRY,
  AP_LIMITS,
  AP_PICK,
  AP_ROLES,
  AP_SHARE305,
  AP_SHARE400,
  AP_TRADE,
} from "./azure-architect-devops-paths/viz/sections.shorts";

export default function AzureArchitectDevopsArticle() {
  return (
    <CloudCertificationArticle
      data={azureArchitectDevopsData}
      sectionLead={{
        overview: <TwoRegionsOneDeployViz />,
        "black-box": (
          <div className="not-prose my-6"><ShortExplainer spec={AP_ROLES} /></div>
        ),
        case: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_CASE} /></div>
        ),
        picture: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_ENTRY} /></div>
        ),
        need: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_TRADE} /></div>
        ),
        names: <ExpertPrereqMapViz />,
        mechanism: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_PICK} /></div>
        ),
        source: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_SHARE305} /></div>
        ),
        comparison: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_SHARE400} /></div>
        ),
        limits: (
          <div className="not-prose my-6"><ShortExplainer spec={AP_LIMITS} /></div>
        ),
      }}
      paragraphLead={{ case: { 1: <CanaryStepViz /> } }}
    />
  );
}
