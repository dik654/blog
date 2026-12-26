import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import { b300BlueprintData } from "./ai-infrastructure-study/data";
import { TRAFFIC_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/traffic.shorts";
import { COUNT_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/count.shorts";
import ExpansionBoundaryViz from "./ai-infrastructure-b300-128-blueprint/viz/ExpansionBoundaryViz";
import { LEDGER_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/ledgers.shorts";
import { LIMIT_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/limits.shorts";
import { NAMES_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/names.shorts";
import NodeExpansionViz from "./ai-infrastructure-b300-128-blueprint/viz/NodeExpansionViz";
import { OPEN_ITEM_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/open-items.shorts";
import { REQUEST_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/request.shorts";
import { TRACE_FLOW } from "./ai-infrastructure-b300-128-blueprint/viz/trace.shorts";

export default function B300BlueprintArticle() {
  return (
    <CloudCertificationArticle
      data={b300BlueprintData}
      sectionLead={{
        overview: <ShortExplainer spec={REQUEST_FLOW} />,
        "black-box": <ShortExplainer spec={LEDGER_FLOW} />,
        case: <ShortExplainer spec={COUNT_FLOW} />,
        picture: <ShortExplainer spec={TRAFFIC_FLOW} />,
        need: <ShortExplainer spec={OPEN_ITEM_FLOW} />,
        names: <ShortExplainer spec={NAMES_FLOW} />,
        mechanism: <ShortExplainer spec={TRACE_FLOW} />,
        source: <NodeExpansionViz />,
        comparison: <ExpansionBoundaryViz />,
        limits: <ShortExplainer spec={LIMIT_FLOW} />,
      }}
    />
  );
}
