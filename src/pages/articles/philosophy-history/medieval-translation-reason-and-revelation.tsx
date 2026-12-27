import ShortExplainer from "@/components/viz/ShortExplainer";
import PhilosophyHistoryArticle from "./PhilosophyHistoryArticle";
import FirstCauseDisputeViz from "./medieval-translation-reason-and-revelation/viz/FirstCauseDisputeViz";
import TranslationWebViz from "./medieval-translation-reason-and-revelation/viz/TranslationWebViz";
import {
  MED_BLACKBOX_SHORT,
  MED_CASE_SHORT,
  MED_COMPARE_SHORT,
  MED_LIMITS_SHORT,
  MED_MECHANISM_SHORT,
  MED_NAMES_SHORT,
  MED_NEED_SHORT,
  MED_OVERVIEW_SHORT,
  MED_SOURCE_SHORT,
} from "./medieval-translation-reason-and-revelation/viz/sections.shorts";
import { medievalTranslationData } from "./philosophy-history-expansion-data";

// 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
// `...data` 꼴은 글 머리 감사가 절 id를 데이터 파일에서 읽는 형태다.
const { ...data } = medievalTranslationData;
data.figures = {
  overview: { 0: <ShortExplainer spec={MED_OVERVIEW_SHORT} /> },
  "black-box": { 0: <ShortExplainer spec={MED_BLACKBOX_SHORT} /> },
  case: { 0: <ShortExplainer spec={MED_CASE_SHORT} /> },
  picture: { 0: <TranslationWebViz /> },
  need: { 0: <ShortExplainer spec={MED_NEED_SHORT} /> },
  names: { 0: <ShortExplainer spec={MED_NAMES_SHORT} /> },
  mechanism: { 0: <ShortExplainer spec={MED_MECHANISM_SHORT} />, 1: <FirstCauseDisputeViz /> },
  source: { 0: <ShortExplainer spec={MED_SOURCE_SHORT} /> },
  comparison: { 0: <ShortExplainer spec={MED_COMPARE_SHORT} /> },
  limits: { 0: <ShortExplainer spec={MED_LIMITS_SHORT} /> },
};

export default function MedievalTranslationReasonAndRevelation() {
  return <PhilosophyHistoryArticle data={data} />;
}
