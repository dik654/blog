import ShortExplainer from "@/components/viz/ShortExplainer";
import { BEYOND_BALANCE, ORDER_CLOCK, LATE_CANCEL, REVIEW_LOAD } from "./vasp-unfair-trading/viz/sectionHeads.shorts";
import VaspOperationsArticle from "./vasp-operations-article";

// Static shared-template anchors: id="overview" id="information-order-boundary" id="manipulation-surveillance-case" id="market-release" id="paper-fsc-market-surveillance" id="paper-fsc-unfair-results"

export default function VaspUnfairTrading() {
  return (
    <VaspOperationsArticle
      article="vasp-unfair-trading"
      overviewViz={<ShortExplainer spec={BEYOND_BALANCE} />}
      firstViz={<ShortExplainer spec={ORDER_CLOCK} />}
      secondViz={<ShortExplainer spec={LATE_CANCEL} />}
      releaseViz={<ShortExplainer spec={REVIEW_LOAD} />}
    />
  );
}
