import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { warFinanceWelfareData } from "./economic-history-regional-expansion-data";
import BondClaimFlowViz from "./war-finance-public-debt-and-welfare-state-capacity/viz/BondClaimFlowViz";
import InflationRealValueViz from "./war-finance-public-debt-and-welfare-state-capacity/viz/InflationRealValueViz";
import RateBondPriceViz from "./war-finance-public-debt-and-welfare-state-capacity/viz/RateBondPriceViz";
import {
  BLACK_BOX_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./war-finance-public-debt-and-welfare-state-capacity/viz/sections.shorts";
import UkDebtCellsViz from "./war-finance-public-debt-and-welfare-state-capacity/viz/UkDebtCellsViz";
import WarLedgerTimeViz from "./war-finance-public-debt-and-welfare-state-capacity/viz/WarLedgerTimeViz";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = warFinanceWelfareData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BLACK_BOX_SPEC} /> },
  case: { 0: <WarLedgerTimeViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} />, 1: <InflationRealValueViz /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <BondClaimFlowViz />, 1: <RateBondPriceViz /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} />, 1: <UkDebtCellsViz /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function WarFinancePublicDebtAndWelfareStateCapacityArticle() {
  return <WorldHistoryArticle data={data} />;
}
