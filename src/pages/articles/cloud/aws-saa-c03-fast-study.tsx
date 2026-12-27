import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { awsSaaData } from "./awsData";
import MessagingDirectionViz from "./aws-saa-c03-fast-study/viz/MessagingDirectionViz";
import OptionEliminationViz from "./aws-saa-c03-fast-study/viz/OptionEliminationViz";
import QueueBurstViz from "./aws-saa-c03-fast-study/viz/QueueBurstViz";
import RequestPathFailureViz from "./aws-saa-c03-fast-study/viz/RequestPathFailureViz";
import RpoRtoTimelineViz from "./aws-saa-c03-fast-study/viz/RpoRtoTimelineViz";
import {
  SAA_AXES_SHORT,
  SAA_CASE_SHORT,
  SAA_COMPARE_SHORT,
  SAA_DOMAIN_SHORT,
  SAA_LAB_SHORT,
  SAA_NAMES_SHORT,
  SAA_NEED_SHORT,
  SAA_OVERVIEW_SHORT,
} from "./aws-saa-c03-fast-study/viz/sections.shorts";

export default function AwsSaaArticle() {
  return (
    <CloudCertificationArticle
      data={awsSaaData}
      sectionLead={{
        overview: <ShortExplainer spec={SAA_OVERVIEW_SHORT} />,
        "black-box": <ShortExplainer spec={SAA_AXES_SHORT} />,
        case: <ShortExplainer spec={SAA_CASE_SHORT} />,
        picture: <RequestPathFailureViz />,
        need: <ShortExplainer spec={SAA_NEED_SHORT} />,
        names: <ShortExplainer spec={SAA_NAMES_SHORT} />,
        mechanism: <OptionEliminationViz />,
        source: <ShortExplainer spec={SAA_DOMAIN_SHORT} />,
        comparison: <ShortExplainer spec={SAA_COMPARE_SHORT} />,
        limits: <ShortExplainer spec={SAA_LAB_SHORT} />,
      }}
      paragraphLead={{
        case: { 1: <RpoRtoTimelineViz /> },
        need: { 1: <QueueBurstViz /> },
        comparison: { 1: <MessagingDirectionViz /> },
      }}
    />
  );
}
