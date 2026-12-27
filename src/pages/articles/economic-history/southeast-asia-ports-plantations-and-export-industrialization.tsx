import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { southeastAsiaEconomicHistoryData } from "./economic-history-regional-expansion-data";
import ExportLedgerCellsViz from "./southeast-asia-ports-plantations-and-export-industrialization/viz/ExportLedgerCellsViz";
import ForeignDebtSwellViz from "./southeast-asia-ports-plantations-and-export-industrialization/viz/ForeignDebtSwellViz";
import {
  SEA_BLACKBOX,
  SEA_COMPARISON,
  SEA_LIMITS,
  SEA_MECHANISM,
  SEA_NAMES,
  SEA_NEED,
  SEA_OVERVIEW,
  SEA_SOURCE,
} from "./southeast-asia-ports-plantations-and-export-industrialization/viz/sections.shorts";
import TradeTimelineViz from "./southeast-asia-ports-plantations-and-export-industrialization/viz/TradeTimelineViz";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = southeastAsiaEconomicHistoryData;
data.figures = {
  overview: { 0: <ShortExplainer spec={SEA_OVERVIEW} /> },
  "black-box": { 0: <ShortExplainer spec={SEA_BLACKBOX} /> },
  case: { 0: <ExportLedgerCellsViz /> },
  picture: { 0: <TradeTimelineViz /> },
  need: { 0: <ShortExplainer spec={SEA_NEED} /> },
  names: { 0: <ShortExplainer spec={SEA_NAMES} /> },
  mechanism: { 0: <ShortExplainer spec={SEA_MECHANISM} />, 1: <ForeignDebtSwellViz /> },
  source: { 0: <ShortExplainer spec={SEA_SOURCE} /> },
  comparison: { 0: <ShortExplainer spec={SEA_COMPARISON} /> },
  limits: { 0: <ShortExplainer spec={SEA_LIMITS} /> },
};

export default function SoutheastAsiaPortsPlantationsAndExportIndustrializationArticle() {
  return <WorldHistoryArticle data={data} />;
}
