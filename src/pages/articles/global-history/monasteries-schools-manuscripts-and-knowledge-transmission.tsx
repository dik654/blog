import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "./WorldHistoryArticle";
import { knowledgeInstitutionsData } from "./global-history-foundations-expansion-data";
import CopyLineageViz from "./monasteries-schools-manuscripts-and-knowledge-transmission/viz/CopyLineageViz";
import PatronageCutViz from "./monasteries-schools-manuscripts-and-knowledge-transmission/viz/PatronageCutViz";
import { CASE_SPEC, COMPARE_SPEC, FLOWS_SPEC, LIMITS_SPEC, MOVE_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, SOURCE_SPEC } from "./monasteries-schools-manuscripts-and-knowledge-transmission/viz/sections.shorts";

const data = {
  ...knowledgeInstitutionsData,
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={FLOWS_SPEC} /> },
    case: { 0: <ShortExplainer spec={CASE_SPEC} /> },
    picture: { 0: <ShortExplainer spec={MOVE_SPEC} />, 1: <CopyLineageViz /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <PatronageCutViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
};

export default function MonasteriesSchoolsManuscriptsAndKnowledgeTransmissionArticle() {
  return <WorldHistoryArticle data={data} />;
}
