import ShortExplainer from "@/components/viz/ShortExplainer";
import EvidencePathViz from "./consciousness-pain-and-other-minds/viz/EvidencePathViz";
import {
  BLACK_BOX_SHORT,
  CASE_SHORT,
  COMPARISON_SHORT,
  LIMITS_SHORT,
  NAMES_SHORT,
  NEED_SHORT,
  OVERVIEW_SHORT,
  PICTURE_SHORT,
  SOURCE_SHORT,
} from "./consciousness-pain-and-other-minds/viz/sections.shorts";
import PhilosophyTopicArticle, { type PhilosophyTopicArticleData } from "./PhilosophyTopicArticle";
import { consciousnessData } from "./topic-data";

const data: PhilosophyTopicArticleData = {
  ...consciousnessData,
  figures: {
    overview: { 0: <div className="mb-8"><ShortExplainer spec={OVERVIEW_SHORT} /></div> },
    "black-box": { 0: <div className="mb-8"><ShortExplainer spec={BLACK_BOX_SHORT} /></div> },
    case: { 0: <div className="mb-8"><ShortExplainer spec={CASE_SHORT} /></div> },
    picture: { 0: <div className="mb-8"><ShortExplainer spec={PICTURE_SHORT} /></div> },
    need: { 0: <div className="mb-8"><ShortExplainer spec={NEED_SHORT} /></div> },
    names: { 0: <div className="mb-8"><ShortExplainer spec={NAMES_SHORT} /></div> },
    mechanism: { 0: <EvidencePathViz /> },
    source: { 0: <div className="mb-8"><ShortExplainer spec={SOURCE_SHORT} /></div> },
    comparison: { 0: <div className="mb-8"><ShortExplainer spec={COMPARISON_SHORT} /></div> },
    limits: { 0: <div className="mb-8"><ShortExplainer spec={LIMITS_SHORT} /></div> },
  },
};

export default function ConsciousnessPainAndOtherMindsArticle() {
  return <PhilosophyTopicArticle data={data} />;
}
