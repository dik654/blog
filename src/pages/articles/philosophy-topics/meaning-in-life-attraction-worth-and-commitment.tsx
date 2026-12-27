import ShortExplainer from "@/components/viz/ShortExplainer";
import AttractionWorthMapViz from "./meaning-in-life-attraction-worth-and-commitment/viz/AttractionWorthMapViz";
import CommitmentLoopViz from "./meaning-in-life-attraction-worth-and-commitment/viz/CommitmentLoopViz";
import PhilosophyTopicArticle, { type PhilosophyTopicArticleData } from "./PhilosophyTopicArticle";
import {
  MN_BLACKBOX_SHORT,
  MN_CASE_SHORT,
  MN_LIMITS_SHORT,
  MN_NAMES_SHORT,
  MN_NEED_SHORT,
  MN_OVERVIEW_SHORT,
  MN_PICTURE_SHORT,
  MN_SOURCE_SHORT,
} from "./meaning-in-life-attraction-worth-and-commitment/viz/section-flows.shorts";
import { meaningData } from "./topic-data";

const data: PhilosophyTopicArticleData = {
  ...meaningData,
  figures: {
    overview: { 0: <ShortExplainer spec={MN_OVERVIEW_SHORT} /> },
    "black-box": { 0: <ShortExplainer spec={MN_BLACKBOX_SHORT} /> },
    case: { 0: <ShortExplainer spec={MN_CASE_SHORT} /> },
    picture: { 0: <ShortExplainer spec={MN_PICTURE_SHORT} /> },
    need: { 0: <ShortExplainer spec={MN_NEED_SHORT} /> },
    names: { 0: <ShortExplainer spec={MN_NAMES_SHORT} /> },
    mechanism: { 0: <CommitmentLoopViz /> },
    source: { 0: <ShortExplainer spec={MN_SOURCE_SHORT} /> },
    comparison: { 0: <AttractionWorthMapViz /> },
    limits: { 0: <ShortExplainer spec={MN_LIMITS_SHORT} /> },
  },
};

export default function MeaningInLifeAttractionWorthAndCommitmentArticle() {
  return <PhilosophyTopicArticle data={data} />;
}
