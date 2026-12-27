import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { awsClfData } from "./awsData";
import CostToolTimelineViz from "./aws-clf-c02-fast-study/viz/CostToolTimelineViz";
import ExamDomainSplitViz from "./aws-clf-c02-fast-study/viz/ExamDomainSplitViz";
import RegionBoundaryMapViz from "./aws-clf-c02-fast-study/viz/RegionBoundaryMapViz";
import {
  CLF_ADOPT_SHORT,
  CLF_CLUES_SHORT,
  CLF_GUIDE_SHORT,
  CLF_LIMITS_SHORT,
  CLF_NARROW_SHORT,
  CLF_SYMPTOM_SHORT,
  CLF_TIME_SHORT,
} from "./aws-clf-c02-fast-study/viz/sections.shorts";

export default function AwsClfArticle() {
  return (
    <CloudCertificationArticle
      data={awsClfData}
      sectionLead={{
        overview: <ShortExplainer spec={CLF_SYMPTOM_SHORT} />,
        "black-box": <ShortExplainer spec={CLF_CLUES_SHORT} />,
        case: <ShortExplainer spec={CLF_TIME_SHORT} />,
        picture: <ShortExplainer spec={CLF_ADOPT_SHORT} />,
        need: <CostToolTimelineViz />,
        names: <ExamDomainSplitViz />,
        mechanism: <ShortExplainer spec={CLF_NARROW_SHORT} />,
        source: <ShortExplainer spec={CLF_GUIDE_SHORT} />,
        comparison: <RegionBoundaryMapViz />,
        limits: <ShortExplainer spec={CLF_LIMITS_SHORT} />,
      }}
    />
  );
}
