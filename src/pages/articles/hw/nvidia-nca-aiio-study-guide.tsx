import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import { ncaAiioStudyGuideData } from "./ai-infrastructure-study/ncaAiioData";
import TwoNodeStallViz from "./nvidia-nca-aiio-study-guide/viz/TwoNodeStallViz";
import {
  NCA_BOX_SHORT,
  NCA_COUNT_SHORT,
  NCA_DOOR_SHORT,
  NCA_GUIDE_SHORT,
  NCA_LIMIT_SHORT,
  NCA_LOOP_SHORT,
  NCA_NAMES_SHORT,
  NCA_NEXT_SHORT,
  NCA_PROOF_SHORT,
} from "./nvidia-nca-aiio-study-guide/viz/heads.shorts";

export default function NvidiaNcaAiioStudyGuideArticle() {
  return (
    <CloudCertificationArticle
      data={ncaAiioStudyGuideData}
      sectionLead={{
        overview: <TwoNodeStallViz />,
        "black-box": <ShortExplainer spec={NCA_BOX_SHORT} />,
        case: <ShortExplainer spec={NCA_COUNT_SHORT} />,
        picture: <ShortExplainer spec={NCA_DOOR_SHORT} />,
        need: <ShortExplainer spec={NCA_PROOF_SHORT} />,
        names: <ShortExplainer spec={NCA_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={NCA_LOOP_SHORT} />,
        source: <ShortExplainer spec={NCA_GUIDE_SHORT} />,
        comparison: <ShortExplainer spec={NCA_NEXT_SHORT} />,
        limits: <ShortExplainer spec={NCA_LIMIT_SHORT} />,
      }}
    />
  );
}
