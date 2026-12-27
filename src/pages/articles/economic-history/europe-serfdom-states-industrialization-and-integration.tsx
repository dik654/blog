import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle from "../global-history/WorldHistoryArticle";
import { europeInternalEconomicHistoryData } from "./economic-history-regional-expansion-data";
import HarvestLedgerSplitViz from "./europe-serfdom-states-industrialization-and-integration/viz/HarvestLedgerSplitViz";
import ZollvereinAccessionViz from "./europe-serfdom-states-industrialization-and-integration/viz/ZollvereinAccessionViz";
import { BOX_SPEC, COMPARE_SPEC, LIMITS_SPEC, MECHANISM_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./europe-serfdom-states-industrialization-and-integration/viz/sections.shorts";

export default function EuropeSerfdomStatesIndustrializationAndIntegrationArticle() {
  return (
    <WorldHistoryArticle
      data={{
        ...europeInternalEconomicHistoryData,
        figures: {
          overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
          "black-box": { 0: <ShortExplainer spec={BOX_SPEC} /> },
          case: { 0: <HarvestLedgerSplitViz /> },
          picture: { 0: <ShortExplainer spec={PICTURE_SPEC} />, 1: <ZollvereinAccessionViz /> },
          need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
          names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
          mechanism: { 0: <ShortExplainer spec={MECHANISM_SPEC} /> },
          source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
          comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
          limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
        },
      }}
    />
  );
}
