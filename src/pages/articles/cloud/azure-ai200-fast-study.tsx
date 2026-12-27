import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { azureAi200Data } from "./azureData";
import QueueRulesViz from "./azure-ai200-fast-study/viz/QueueRulesViz";
import {
  AZ200_BLACK_SHORT,
  AZ200_CASE_SHORT,
  AZ200_COMPARE_SHORT,
  AZ200_LIMITS_SHORT,
  AZ200_NAMES_SHORT,
  AZ200_PICK_SHORT,
  AZ200_SOURCE_SHORT,
} from "./azure-ai200-fast-study/viz/sectionFlows.shorts";
import SyncWaitViz from "./azure-ai200-fast-study/viz/SyncWaitViz";
import TraceJoinViz from "./azure-ai200-fast-study/viz/TraceJoinViz";

export default function AzureAi200FastStudyArticle() {
  return (
    <CloudCertificationArticle
      data={azureAi200Data}
      sectionLead={{
        overview: <SyncWaitViz />,
        "black-box": <ShortExplainer spec={AZ200_BLACK_SHORT} />,
        case: <ShortExplainer spec={AZ200_CASE_SHORT} />,
        picture: <ShortExplainer spec={AZ200_PICK_SHORT} />,
        need: <QueueRulesViz />,
        names: <ShortExplainer spec={AZ200_NAMES_SHORT} />,
        mechanism: <TraceJoinViz />,
        source: <ShortExplainer spec={AZ200_SOURCE_SHORT} />,
        comparison: <ShortExplainer spec={AZ200_COMPARE_SHORT} />,
        limits: <ShortExplainer spec={AZ200_LIMITS_SHORT} />,
      }}
    />
  );
}
