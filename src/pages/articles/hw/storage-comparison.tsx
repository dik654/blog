import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, PATH, WHY, NAMES, MECHANISM, LAB } from "./storage-comparison/viz/sectionHeads.shorts";
import ModernArticle from "./storage-comparison/ModernArticle";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { storageComparisonFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import CheckpointLossViz from "./storage-comparison/viz/CheckpointLossViz";
export default function StorageComparisonArticle() {
  return (
    <>
      <HardwareTeachOpening data={hardwareTeachCases.storageComparison}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        pathVisual={<ShortExplainer spec={PATH} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />}
        numbersVisual={<CheckpointLossViz />}
      />
      <HardwareTeachMechanism data={hardwareTeachCases.storageComparison} visual={<ShortExplainer spec={MECHANISM} />}>
        <ModernArticle />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={storageComparisonFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </>
  );
}
