import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, PATH, WHY, NAMES, MECHANISM, LAB } from "./server-vs-desktop/viz/sectionHeads.shorts";
import ModernArticle from "./server-vs-desktop/ModernArticle";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { serverVsDesktopFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import LaneBudgetViz from "./server-vs-desktop/viz/LaneBudgetViz";
export default function ServerVsDesktopArticle() {
  return (
    <>
      <HardwareTeachOpening data={hardwareTeachCases.serverVsDesktop}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        pathVisual={<ShortExplainer spec={PATH} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />}
        numbersVisual={<LaneBudgetViz />}
      />
      <HardwareTeachMechanism data={hardwareTeachCases.serverVsDesktop} visual={<ShortExplainer spec={MECHANISM} />}>
        <ModernArticle />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={serverVsDesktopFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </>
  );
}
