import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { awsDeveloperCloudOpsData } from "./awsData";
import FailedDeployRollbackViz from "./aws-developer-cloudops-paths/viz/FailedDeployRollbackViz";
import RetryIdempotencyViz from "./aws-developer-cloudops-paths/viz/RetryIdempotencyViz";
import VerbTallyViz from "./aws-developer-cloudops-paths/viz/VerbTallyViz";
import {
  CDO_DVA_SHORT,
  CDO_LAB_SHORT,
  CDO_MEET_SHORT,
  CDO_NAMES_SHORT,
  CDO_PATH_SHORT,
  CDO_SOA_SHORT,
  CDO_SYMPTOM_SHORT,
} from "./aws-developer-cloudops-paths/viz/sections.shorts";

export default function AwsDeveloperCloudOpsArticle() {
  return (
    <CloudCertificationArticle
      data={awsDeveloperCloudOpsData}
      sectionLead={{
        overview: <ShortExplainer spec={CDO_SYMPTOM_SHORT} />,
        "black-box": <ShortExplainer spec={CDO_PATH_SHORT} />,
        case: <FailedDeployRollbackViz />,
        picture: <ShortExplainer spec={CDO_MEET_SHORT} />,
        need: <RetryIdempotencyViz />,
        names: <ShortExplainer spec={CDO_NAMES_SHORT} />,
        mechanism: <VerbTallyViz />,
        source: <ShortExplainer spec={CDO_DVA_SHORT} />,
        comparison: <ShortExplainer spec={CDO_SOA_SHORT} />,
        limits: <ShortExplainer spec={CDO_LAB_SHORT} />,
      }}
    />
  );
}
