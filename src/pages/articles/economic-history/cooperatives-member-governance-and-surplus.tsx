import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import MemberCycleViz from "./cooperatives-member-governance-and-surplus/viz/MemberCycleViz";
import SurplusSplitViz from "./cooperatives-member-governance-and-surplus/viz/SurplusSplitViz";
import {
  BLACK_BOX_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./cooperatives-member-governance-and-surplus/viz/sections.shorts";
import { cooperativeMemberEconomyData } from "./economic-history-institutional-data";

const { ...data } = cooperativeMemberEconomyData;
data.figures = {
  overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
  "black-box": { 0: <ShortExplainer spec={BLACK_BOX_SPEC} /> },
  case: { 0: <SurplusSplitViz /> },
  picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
  need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
  names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
  mechanism: { 0: <MemberCycleViz /> },
  source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
  comparison: { 0: <ShortExplainer spec={COMPARISON_SPEC} /> },
  limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
};

export default function CooperativesMemberGovernanceAndSurplusArticle() {
  return <WorldHistoryArticle data={data} />;
}
