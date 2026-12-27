import ShortExplainer from "@/components/viz/ShortExplainer";
import { AE_OVERVIEW_SHORT } from "./aesthetic-taste-judgment-and-context/viz/overview.shorts";
import { AE_BOX_SHORT } from "./aesthetic-taste-judgment-and-context/viz/black-box.shorts";
import { AE_PICTURE_SHORT } from "./aesthetic-taste-judgment-and-context/viz/picture.shorts";
import { AE_NEED_SHORT } from "./aesthetic-taste-judgment-and-context/viz/need.shorts";
import { AE_NAMES_SHORT } from "./aesthetic-taste-judgment-and-context/viz/names.shorts";
import { AE_SOURCE_SHORT } from "./aesthetic-taste-judgment-and-context/viz/source.shorts";
import { AE_COMPARE_SHORT } from "./aesthetic-taste-judgment-and-context/viz/comparison.shorts";
import { AE_LIMITS_SHORT } from "./aesthetic-taste-judgment-and-context/viz/limits.shorts";
import ListeningPassesViz from "./aesthetic-taste-judgment-and-context/viz/ListeningPassesViz";
import VoteAndReasonViz from "./aesthetic-taste-judgment-and-context/viz/VoteAndReasonViz";
import PhilosophyTopicArticle, { type PhilosophyTopicArticleData } from "./PhilosophyTopicArticle";
import { aestheticsData } from "./topic-data";

const data: PhilosophyTopicArticleData = {
  ...aestheticsData,
  figures: {
    overview: { 0: <ShortExplainer spec={AE_OVERVIEW_SHORT} /> },
    "black-box": { 0: <ShortExplainer spec={AE_BOX_SHORT} /> },
    case: { 0: <VoteAndReasonViz /> },
    picture: { 0: <ShortExplainer spec={AE_PICTURE_SHORT} /> },
    need: { 0: <ShortExplainer spec={AE_NEED_SHORT} /> },
    names: { 0: <ShortExplainer spec={AE_NAMES_SHORT} /> },
    mechanism: { 0: <ListeningPassesViz /> },
    source: { 0: <ShortExplainer spec={AE_SOURCE_SHORT} /> },
    comparison: { 0: <ShortExplainer spec={AE_COMPARE_SHORT} /> },
    limits: { 0: <ShortExplainer spec={AE_LIMITS_SHORT} /> },
  },
};

export default function AestheticTasteJudgmentAndContextArticle() {
  return <PhilosophyTopicArticle data={data} />;
}
