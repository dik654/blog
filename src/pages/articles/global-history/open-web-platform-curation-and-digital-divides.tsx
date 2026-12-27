import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";
import { digitalInformationOrderData } from "./global-history-foundations-expansion-data";
import ExposureFunnelViz from "./open-web-platform-curation-and-digital-divides/viz/ExposureFunnelViz";
import FeedbackLoopViz from "./open-web-platform-curation-and-digital-divides/viz/FeedbackLoopViz";
import LayerControlViz from "./open-web-platform-curation-and-digital-divides/viz/LayerControlViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./open-web-platform-curation-and-digital-divides/viz/sections.shorts";

const data: WorldHistoryArticleData = {
  ...digitalInformationOrderData,
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <LayerControlViz /> },
    case: { 0: <ExposureFunnelViz /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <FeedbackLoopViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
};

export default function OpenWebPlatformCurationAndDigitalDividesArticle() {
  return <WorldHistoryArticle data={data} />;
}
