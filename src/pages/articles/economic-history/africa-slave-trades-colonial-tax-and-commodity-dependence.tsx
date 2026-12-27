import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import CocoaBoardGateViz from "./africa-slave-trades-colonial-tax-and-commodity-dependence/viz/CocoaBoardGateViz";
import HouseholdToNationChainViz from "./africa-slave-trades-colonial-tax-and-commodity-dependence/viz/HouseholdToNationChainViz";
import PriceHalvingLedgerViz from "./africa-slave-trades-colonial-tax-and-commodity-dependence/viz/PriceHalvingLedgerViz";
import {
  AFR_BLACKBOX_SHORT,
  AFR_COMPARE_SHORT,
  AFR_LIMITS_SHORT,
  AFR_NAMES_SHORT,
  AFR_NEED_SHORT,
  AFR_OVERVIEW_SHORT,
  AFR_PICTURE_SHORT,
  AFR_SOURCE_SHORT,
} from "./africa-slave-trades-colonial-tax-and-commodity-dependence/viz/sections.shorts";
import { africaWorldEconomyData } from "./economic-history-regional-data";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = africaWorldEconomyData;
data.figures = {
  overview: { 0: <ShortExplainer spec={AFR_OVERVIEW_SHORT} /> },
  "black-box": { 0: <ShortExplainer spec={AFR_BLACKBOX_SHORT} /> },
  case: { 0: <PriceHalvingLedgerViz /> },
  picture: { 0: <ShortExplainer spec={AFR_PICTURE_SHORT} /> },
  need: { 0: <ShortExplainer spec={AFR_NEED_SHORT} /> },
  names: { 0: <ShortExplainer spec={AFR_NAMES_SHORT} />, 3: <CocoaBoardGateViz /> },
  mechanism: { 0: <HouseholdToNationChainViz /> },
  source: { 0: <ShortExplainer spec={AFR_SOURCE_SHORT} /> },
  comparison: { 0: <ShortExplainer spec={AFR_COMPARE_SHORT} /> },
  limits: { 0: <ShortExplainer spec={AFR_LIMITS_SHORT} /> },
};

export default function Article() {
  return <WorldHistoryArticle data={data} />;
}
