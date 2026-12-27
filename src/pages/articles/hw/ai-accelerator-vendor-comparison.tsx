import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCIDENT, PATH, NUMBER, WHY, NAMES, MECHANISM, LAB } from "./ai-accelerator-vendor-comparison/viz/sectionHeads.shorts";
import Overview from "./ai-accelerator-vendor-comparison/Overview";
import MemoryAxis from "./ai-accelerator-vendor-comparison/MemoryAxis";
import LinkAxis from "./ai-accelerator-vendor-comparison/LinkAxis";
import FormFactor from "./ai-accelerator-vendor-comparison/FormFactor";
import SoftwareAxis from "./ai-accelerator-vendor-comparison/SoftwareAxis";
import SnapshotGate from "./ai-accelerator-vendor-comparison/SnapshotGate";
import {
  acceleratorVendorFieldLab,
  acceleratorVendorTeachCase,
} from "./ai-accelerator-vendor-comparison/teachData";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";

/**
 * 같은 요청으로 다섯 가지 조건을 확인해 가속기를 비교한다.
 *
 * 스펙 스냅샷은 2026-11-02 기준 각 벤더 공식 문서에서 가져왔다.
 */
export default function AiAcceleratorVendorComparisonArticle() {
  return (
    <div className="space-y-16">
      <HardwareTeachOpening data={acceleratorVendorTeachCase}
        incidentVisual={<ShortExplainer spec={INCIDENT} />}
        pathVisual={<ShortExplainer spec={PATH} />}
        numbersVisual={<ShortExplainer spec={NUMBER} />}
        whyVisual={<ShortExplainer spec={WHY} />}
        namesVisual={<ShortExplainer spec={NAMES} />}
      />
      <HardwareTeachMechanism data={acceleratorVendorTeachCase} visual={<ShortExplainer spec={MECHANISM} />}>
        <Overview />
        <MemoryAxis />
        <LinkAxis />
        <FormFactor />
        <SoftwareAxis />
        <SnapshotGate />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={acceleratorVendorFieldLab} visual={<ShortExplainer spec={LAB} />} />
    </div>
  );
}
