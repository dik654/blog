import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { certificationRoadmapData } from "./commonData";
import ExamPathViz from "./cloud-certification-roadmap-2026/viz/ExamPathViz";
import {
  RM_AZURE,
  RM_GUIDE,
  RM_HOURS,
  RM_LIMITS,
  RM_NEED,
  RM_OVERVIEW,
  RM_ROLES,
  RM_SIGNAL,
  RM_STEPS,
} from "./cloud-certification-roadmap-2026/viz/sections.shorts";

export default function CloudCertificationRoadmapArticle() {
  return (
    <CloudCertificationArticle
      data={certificationRoadmapData}
      sectionLead={{
        overview: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_OVERVIEW} /></div>
        ),
        "black-box": (
          <div className="not-prose my-6"><ShortExplainer spec={RM_ROLES} /></div>
        ),
        case: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_HOURS} /></div>
        ),
        picture: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_SIGNAL} /></div>
        ),
        need: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_NEED} /></div>
        ),
        names: <ExamPathViz />,
        mechanism: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_STEPS} /></div>
        ),
        source: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_GUIDE} /></div>
        ),
        comparison: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_AZURE} /></div>
        ),
        limits: (
          <div className="not-prose my-6"><ShortExplainer spec={RM_LIMITS} /></div>
        ),
      }}
    />
  );
}
