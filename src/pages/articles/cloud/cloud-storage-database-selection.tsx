import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "./CloudCertificationArticle";
import { storageDatabaseSelectionData } from "./systemsData";
import AccessUnitViz from "./cloud-storage-database-selection/viz/AccessUnitViz";
import RedundancyScopeViz from "./cloud-storage-database-selection/viz/RedundancyScopeViz";
import ReplicaBackupViz from "./cloud-storage-database-selection/viz/ReplicaBackupViz";
import StorageSplitViz from "./cloud-storage-database-selection/viz/StorageSplitViz";
import {
  CSTORE_AWS_SHORT,
  CSTORE_AZURE_SHORT,
  CSTORE_LIMITS_SHORT,
  CSTORE_NAMES_SHORT,
  CSTORE_PROCEDURE_SHORT,
  CSTORE_QUESTIONS_SHORT,
  CSTORE_SYMPTOM_SHORT,
} from "./cloud-storage-database-selection/viz/sections.shorts";

export default function CloudStorageSelectionArticle() {
  return (
    <CloudCertificationArticle
      data={storageDatabaseSelectionData}
      sectionLead={{
        overview: <ShortExplainer spec={CSTORE_SYMPTOM_SHORT} />,
        "black-box": <ShortExplainer spec={CSTORE_QUESTIONS_SHORT} />,
        case: <StorageSplitViz />,
        picture: <AccessUnitViz />,
        need: <ReplicaBackupViz />,
        names: <ShortExplainer spec={CSTORE_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={CSTORE_PROCEDURE_SHORT} />,
        source: <ShortExplainer spec={CSTORE_AWS_SHORT} />,
        comparison: <ShortExplainer spec={CSTORE_AZURE_SHORT} />,
        limits: <ShortExplainer spec={CSTORE_LIMITS_SHORT} />,
      }}
      paragraphLead={{ comparison: { 1: <RedundancyScopeViz /> } }}
    />
  );
}
