import ShortExplainer from "@/components/viz/ShortExplainer";
import { COUNT_LEFT, SAME_TIME, MISSING_DEBT, CHECK_AGAIN } from "./vasp-custody-management/viz/sectionHeads.shorts";
import VaspOperationsArticle from "./vasp-operations-article";

// Static shared-template anchors: id="overview" id="asset-liability-control" id="proof-withdrawal-boundary" id="custody-release" id="paper-fsc-vasp-custody" id="paper-fatf-vasp-custody"

export default function VaspCustodyManagement() {
  return (
    <VaspOperationsArticle
      article="vasp-custody-management"
      overviewViz={<ShortExplainer spec={COUNT_LEFT} />}
      firstViz={<ShortExplainer spec={SAME_TIME} />}
      secondViz={<ShortExplainer spec={MISSING_DEBT} />}
      releaseViz={<ShortExplainer spec={CHECK_AGAIN} />}
    />
  );
}
