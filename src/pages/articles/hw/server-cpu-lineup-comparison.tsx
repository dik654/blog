import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, PATH, NUMBER, WHY, NAMES, MECHANISM, LAB } from "./server-cpu-lineup-comparison/viz/sectionHeads.shorts";
import Overview from "./server-cpu-lineup-comparison/Overview";
import LaneBudget from "./server-cpu-lineup-comparison/LaneBudget";
import MemoryChannels from "./server-cpu-lineup-comparison/MemoryChannels";
import CoreCharacter from "./server-cpu-lineup-comparison/CoreCharacter";
import ProductTiers from "./server-cpu-lineup-comparison/ProductTiers";
import SelectionGate from "./server-cpu-lineup-comparison/SelectionGate";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { serverCpuFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";

/**
 * GPU 서버의 CPU는 레인과 채널로 고른다
 *
 * 예시 플랫폼 사양은 2026-11-02 기준 제조사 공식 자료에서 가져왔다.
 */
export default function ServerCpuLineupComparisonArticle() {
  return (
    <div className="space-y-16">
      <HardwareTeachOpening data={hardwareTeachCases.serverCpu}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        pathVisual={<ShortExplainer spec={PATH} />}
        numbersVisual={<ShortExplainer spec={NUMBER} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />} />
      <HardwareTeachMechanism data={hardwareTeachCases.serverCpu} visual={<ShortExplainer spec={MECHANISM} />}>
        <Overview />
        <LaneBudget />
        <MemoryChannels />
        <CoreCharacter />
        <ProductTiers />
        <SelectionGate />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={serverCpuFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </div>
  );
}
