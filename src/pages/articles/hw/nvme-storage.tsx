import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, NUMBER, WHY, NAMES, MECHANISM, LAB } from "./nvme-storage/viz/sectionHeads.shorts";
import ModernArticle from "./nvme-storage/ModernArticle";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { nvmeFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import FlashRewriteViz from "./nvme-storage/viz/FlashRewriteViz";
export default function NVMeStorageArticle() {
  return (
    <>
      <HardwareTeachOpening data={hardwareTeachCases.nvme}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        numbersVisual={<ShortExplainer spec={NUMBER} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />}
        pathVisual={<FlashRewriteViz />}
      />
      <HardwareTeachMechanism data={hardwareTeachCases.nvme} visual={<ShortExplainer spec={MECHANISM} />}>
        <ModernArticle />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={nvmeFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </>
  );
}
