import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import { schedulerChoiceData } from "./ai-infrastructure-study/data";
import GangAllocationViz from "./kubernetes-vs-slurm-gpu-scheduling/viz/GangAllocationViz";
import ReconcileGenerationViz from "./kubernetes-vs-slurm-gpu-scheduling/viz/ReconcileGenerationViz";
import {
  SCHED_OVERVIEW_SHORT,
  SCHED_LIFECYCLE_SHORT,
  SCHED_PICTURE_SHORT,
  SCHED_NEED_SHORT,
  SCHED_NAMES_SHORT,
  SCHED_CHOICE_SHORT,
  SCHED_SLURM_SHORT,
  SCHED_JOB_SHORT,
  SCHED_OWNER_SHORT,
} from "./kubernetes-vs-slurm-gpu-scheduling/viz/sections.shorts";

export default function SchedulerChoiceArticle() {
  return (
    <CloudCertificationArticle
      data={schedulerChoiceData}
      sectionLead={{
        overview: <ShortExplainer spec={SCHED_OVERVIEW_SHORT} />,
        "black-box": <ShortExplainer spec={SCHED_LIFECYCLE_SHORT} />,
        picture: <ShortExplainer spec={SCHED_PICTURE_SHORT} />,
        need: <ShortExplainer spec={SCHED_NEED_SHORT} />,
        names: <ShortExplainer spec={SCHED_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={SCHED_CHOICE_SHORT} />,
        source: <ShortExplainer spec={SCHED_SLURM_SHORT} />,
        comparison: <ShortExplainer spec={SCHED_JOB_SHORT} />,
        limits: <ShortExplainer spec={SCHED_OWNER_SHORT} />,
      }}
      paragraphLead={{
        case: { 0: <GangAllocationViz /> },
        comparison: { 2: <ReconcileGenerationViz /> },
      }}
    />
  );
}
