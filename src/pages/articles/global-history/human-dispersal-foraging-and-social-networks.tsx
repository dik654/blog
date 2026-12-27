import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "./WorldHistoryArticle";
import { humanDispersalData } from "./global-history-foundations-expansion-data";
import DroughtResponseViz from "./human-dispersal-foraging-and-social-networks/viz/DroughtResponseViz";
import ShellEvidenceViz from "./human-dispersal-foraging-and-social-networks/viz/ShellEvidenceViz";
import {
  CASE_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  LINKS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  ROUTE_SPEC,
  SOURCE_SPEC,
} from "./human-dispersal-foraging-and-social-networks/viz/sections.shorts";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// 나머지 구문(...data)은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = humanDispersalData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={LINKS_SPEC} /> },
  case: { 0: <ShortExplainer spec={CASE_SPEC} /> },
  picture: { 0: <ShortExplainer spec={ROUTE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} />, 1: <ShellEvidenceViz /> },
  mechanism: { 0: <DroughtResponseViz /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function HumanDispersalForagingAndSocialNetworksArticle() {
  return <WorldHistoryArticle data={data} />;
}
