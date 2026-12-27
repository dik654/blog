import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, PATH, NUMBER, WHY, NAMES, MECHANISM, LAB } from "./gpu-comparison/viz/sectionHeads.shorts";
import ModernArticle from "./gpu-comparison/ModernArticle";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { gpuComparisonFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";

export default function GPUComparisonArticle() {
  return (
    <>
      <HardwareTeachOpening data={hardwareTeachCases.gpuComparison}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        pathVisual={<ShortExplainer spec={PATH} />}
        numbersVisual={<ShortExplainer spec={NUMBER} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />}
      />
      <HardwareTeachMechanism data={hardwareTeachCases.gpuComparison} visual={<ShortExplainer spec={MECHANISM} />}>
        <ModernArticle />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={gpuComparisonFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </>
  );
}
