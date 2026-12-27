import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { chinaSince1800Data } from "./economic-history-regional-data";
import ReformTimelineViz from "./china-since-1800-households-markets-and-reform/viz/ReformTimelineViz";
import ResidualChainViz from "./china-since-1800-households-markets-and-reform/viz/ResidualChainViz";
import {
  CASE_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  RIGHTS_SPEC,
  TIMELINE_SPEC,
} from "./china-since-1800-households-markets-and-reform/viz/sections.shorts";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = chinaSince1800Data;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={RIGHTS_SPEC} /> },
  case: { 0: <ShortExplainer spec={CASE_SPEC} /> },
  picture: { 0: <ShortExplainer spec={TIMELINE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <ResidualChainViz /> },
  source: { 0: <ReformTimelineViz /> },
  comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function Article() {
  return <WorldHistoryArticle data={data} />;
}
