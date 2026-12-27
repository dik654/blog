import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { paygPensionDemographyData } from "./economic-history-institutional-data";
import DependencyRatioViz from "./pay-as-you-go-pensions-demography-and-fiscal-balance/viz/DependencyRatioViz";
import PaygLedgerViz from "./pay-as-you-go-pensions-demography-and-fiscal-balance/viz/PaygLedgerViz";
import {
  BLACK_BOX_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  MECHANISM_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./pay-as-you-go-pensions-demography-and-fiscal-balance/viz/sections.shorts";

// audit:article-head가 data 이름을 따라 절 id를 읽도록, 원본을 펼쳐 받은 뒤 그림만 덧붙인다.
const { ...data } = paygPensionDemographyData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BLACK_BOX_SPEC} /> },
  case: { 0: <PaygLedgerViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <ShortExplainer spec={MECHANISM_SPEC} /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <ShortExplainer spec={COMPARISON_SPEC} />, 2: <DependencyRatioViz /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function PayAsYouGoPensionsDemographyAndFiscalBalanceArticle() {
  return <WorldHistoryArticle data={data} />;
}
