import Overview from "./consumer-gpu-moe-communication-gap/Overview";
import CapacityMod from "./consumer-gpu-moe-communication-gap/CapacityMod";
import NvlinkGapQuantified from "./consumer-gpu-moe-communication-gap/NvlinkGapQuantified";
import MoeCommunicationSensitivity from "./consumer-gpu-moe-communication-gap/MoeCommunicationSensitivity";
import EngineeringRecovery from "./consumer-gpu-moe-communication-gap/EngineeringRecovery";
import ReleaseGate from "./consumer-gpu-moe-communication-gap/ReleaseGate";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening, { HardwareTeachMechanism } from "./HardwareTeachOpening";
import { consumerMoeFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import SplitFitViz from "./consumer-gpu-moe-communication-gap/viz/SplitFitViz";

export default function ConsumerGpuMoeCommunicationGapArticle() {
  return (
    <div className="space-y-12">
      <HardwareTeachOpening data={hardwareTeachCases.consumerMoe} numbersVisual={<SplitFitViz />} />
      <HardwareTeachMechanism data={hardwareTeachCases.consumerMoe}>
        <Overview />
        <CapacityMod />
        <NvlinkGapQuantified />
        <MoeCommunicationSensitivity />
        <EngineeringRecovery />
        <ReleaseGate />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={consumerMoeFieldLab} />
    </div>
  );
}
