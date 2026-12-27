import ShortExplainer from "@/components/viz/ShortExplainer";
import { CARRY_COST, CARRY_TIME, CARRY_NET, CARRY_MOVE, CARRY_BASIS, CARRY_FAIR, CARRY_VIEW, CARRY_REAL } from "./no-arbitrage-cost-of-carry-and-basis/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { noArbitrageData } from "./derivative-data";
import BasisConvergenceViz from "./no-arbitrage-cost-of-carry-and-basis/viz/BasisConvergenceViz";
import HedgedVsForecastViz from "./no-arbitrage-cost-of-carry-and-basis/viz/HedgedVsForecastViz";
import NoTradeBandViz from "./no-arbitrage-cost-of-carry-and-basis/viz/NoTradeBandViz";

export default function NoArbitrageCostOfCarryArticle() {
  return (
    <DerivativeDeepArticle
      data={noArbitrageData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CARRY_COST} /> },
        "black-box": { 0: <ShortExplainer spec={CARRY_TIME} /> },
        "case": { 0: <ShortExplainer spec={CARRY_NET} /> },
        "picture": { 0: <HedgedVsForecastViz /> },
        "need": { 0: <ShortExplainer spec={CARRY_MOVE} /> },
        "names": { 0: <ShortExplainer spec={CARRY_BASIS} /> },
        "mechanism": { 0: <NoTradeBandViz />, 1: <BasisConvergenceViz /> },
        "source": { 0: <ShortExplainer spec={CARRY_FAIR} /> },
        "comparison": { 0: <ShortExplainer spec={CARRY_VIEW} /> },
        "limits": { 0: <ShortExplainer spec={CARRY_REAL} /> },
      }}
    />
  );
}
