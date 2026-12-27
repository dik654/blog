import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import CorridorDirectionViz from "./central-asia-pastoralism-irrigation-planning-and-corridors/viz/CorridorDirectionViz";
import UpstreamDownstreamSeasonViz from "./central-asia-pastoralism-irrigation-planning-and-corridors/viz/UpstreamDownstreamSeasonViz";
import WaterPriorityCellsViz from "./central-asia-pastoralism-irrigation-planning-and-corridors/viz/WaterPriorityCellsViz";
import { CA_BLACKBOX, CA_COMPARE, CA_LIMITS, CA_MECHANISM, CA_NAMES, CA_NEED, CA_OVERVIEW, CA_SOURCE } from "./central-asia-pastoralism-irrigation-planning-and-corridors/viz/section-flows.shorts";
import { centralAsiaEconomicHistoryData } from "./economic-history-regional-expansion-data";

const data = {
  ...centralAsiaEconomicHistoryData,
  // 문단 번호 0 자리에 둔 그림은 절 제목 바로 아래에 온다.
  figures: {
    overview: { 0: <ShortExplainer spec={CA_OVERVIEW} /> },
    "black-box": { 0: <ShortExplainer spec={CA_BLACKBOX} /> },
    case: { 0: <WaterPriorityCellsViz />, 1: <UpstreamDownstreamSeasonViz /> },
    picture: { 0: <CorridorDirectionViz /> },
    need: { 0: <ShortExplainer spec={CA_NEED} /> },
    names: { 0: <ShortExplainer spec={CA_NAMES} /> },
    mechanism: { 0: <ShortExplainer spec={CA_MECHANISM} /> },
    source: { 0: <ShortExplainer spec={CA_SOURCE} /> },
    comparison: { 0: <ShortExplainer spec={CA_COMPARE} /> },
    limits: { 0: <ShortExplainer spec={CA_LIMITS} /> },
  },
};

export default function CentralAsiaPastoralismIrrigationPlanningAndCorridorsArticle() {
  return <WorldHistoryArticle data={data} />;
}
