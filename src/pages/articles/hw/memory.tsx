import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, PATH, WHY, NAMES, MECHANISM, LAB } from "./memory/viz/sectionHeads.shorts";
import Overview from "./memory/Overview";
import DDR from "./memory/DDR";
import ECC from "./memory/ECC";
import RDIMM from "./memory/RDIMM";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { memoryFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import ChannelPopulationViz from "./memory/viz/ChannelPopulationViz";

export default function MemoryArticle() {
  return (
    <>
      <HardwareTeachOpening data={hardwareTeachCases.memory}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        pathVisual={<ShortExplainer spec={PATH} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />}
        numbersVisual={<ChannelPopulationViz />} />
      <HardwareTeachMechanism data={hardwareTeachCases.memory} visual={<ShortExplainer spec={MECHANISM} />}>
        <Overview />
        <DDR />
        <ECC />
        <RDIMM />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={memoryFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </>
  );
}
