import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import CreditBufferViz from "./development-banks-mandates-credit-and-governance/viz/CreditBufferViz";
import LoanCycleViz from "./development-banks-mandates-credit-and-governance/viz/LoanCycleViz";
import {
  BLACK_BOX_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./development-banks-mandates-credit-and-governance/viz/sections.shorts";
import { developmentBankHistoryData } from "./economic-history-institutional-data";

// audit:article-head가 data 이름을 따라 절 id를 읽도록, 원본을 펼쳐 받은 뒤 그림만 덧붙인다.
const { ...data } = developmentBankHistoryData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BLACK_BOX_SPEC} /> },
  case: { 0: <CreditBufferViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <LoanCycleViz /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <ShortExplainer spec={COMPARISON_SPEC} /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function DevelopmentBanksMandatesCreditAndGovernanceArticle() {
  return <WorldHistoryArticle data={data} />;
}
