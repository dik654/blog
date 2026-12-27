import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { northAmericaEconomicHistoryData } from "./economic-history-regional-expansion-data";
import LandToCollateralViz from "./north-america-land-slavery-railroads-and-mass-production/viz/LandToCollateralViz";
import RailroadCounterfactualViz from "./north-america-land-slavery-railroads-and-mass-production/viz/RailroadCounterfactualViz";
import {
  NA_BLACKBOX_SHORT,
  NA_CASE_SHORT,
  NA_COMPARE_SHORT,
  NA_LIMITS_SHORT,
  NA_NAMES_SHORT,
  NA_NEED_SHORT,
  NA_OVERVIEW_SHORT,
  NA_PICTURE_SHORT,
  NA_SOURCE_SHORT,
} from "./north-america-land-slavery-railroads-and-mass-production/viz/sections.shorts";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = northAmericaEconomicHistoryData;
data.figures = {
  overview: { 0: <ShortExplainer spec={NA_OVERVIEW_SHORT} /> },
  "black-box": { 0: <ShortExplainer spec={NA_BLACKBOX_SHORT} /> },
  case: { 0: <ShortExplainer spec={NA_CASE_SHORT} /> },
  picture: { 0: <ShortExplainer spec={NA_PICTURE_SHORT} /> },
  need: { 0: <ShortExplainer spec={NA_NEED_SHORT} />, 1: <RailroadCounterfactualViz /> },
  names: { 0: <ShortExplainer spec={NA_NAMES_SHORT} /> },
  mechanism: { 0: <LandToCollateralViz /> },
  source: { 0: <ShortExplainer spec={NA_SOURCE_SHORT} /> },
  comparison: { 0: <ShortExplainer spec={NA_COMPARE_SHORT} /> },
  limits: { 0: <ShortExplainer spec={NA_LIMITS_SHORT} /> },
};

export default function NorthAmericaLandSlaveryRailroadsAndMassProductionArticle() {
  return <WorldHistoryArticle data={data} />;
}
