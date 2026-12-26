import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import { storageIoData } from "./ai-infrastructure-study/data";
import CheckpointCompletionViz from "./ai-cluster-storage-io/viz/CheckpointCompletionViz";
import InFlightRequestsViz from "./ai-cluster-storage-io/viz/InFlightRequestsViz";
import IoBudgetOverlapViz from "./ai-cluster-storage-io/viz/IoBudgetOverlapViz";
import ReadPathLayersViz from "./ai-cluster-storage-io/viz/ReadPathLayersViz";
import RebuildSpreadViz from "./ai-cluster-storage-io/viz/RebuildSpreadViz";
import SteadyStateWindowViz from "./ai-cluster-storage-io/viz/SteadyStateWindowViz";
import {
  STORAGE_LIVE_SHORT,
  STORAGE_NAME_SHORT,
  STORAGE_OVERVIEW_SHORT,
  STORAGE_PASS_SHORT,
  STORAGE_PATH_SHORT,
  STORAGE_PLACE_SHORT,
  STORAGE_POC_SHORT,
  STORAGE_TRACE_SHORT,
} from "./ai-cluster-storage-io/viz/sections.shorts";

export default function AiClusterStorageArticle() {
  return (
    <CloudCertificationArticle
      data={storageIoData}
      sectionLead={{
        overview: <ShortExplainer spec={STORAGE_OVERVIEW_SHORT} />,
        "black-box": <ShortExplainer spec={STORAGE_PATH_SHORT} />,
        case: <InFlightRequestsViz />,
        picture: <ShortExplainer spec={STORAGE_PLACE_SHORT} />,
        need: <ShortExplainer spec={STORAGE_LIVE_SHORT} />,
        names: <ShortExplainer spec={STORAGE_NAME_SHORT} />,
        mechanism: <ShortExplainer spec={STORAGE_TRACE_SHORT} />,
        source: <ReadPathLayersViz />,
        comparison: <ShortExplainer spec={STORAGE_POC_SHORT} />,
        limits: <ShortExplainer spec={STORAGE_PASS_SHORT} />,
      }}
      paragraphLead={{
        need: { 1: <CheckpointCompletionViz /> },
        mechanism: { 2: <IoBudgetOverlapViz /> },
        comparison: { 4: <SteadyStateWindowViz /> },
        limits: { 5: <RebuildSpreadViz /> },
      }}
    />
  );
}
