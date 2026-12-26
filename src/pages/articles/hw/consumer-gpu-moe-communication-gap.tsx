import Overview from "./consumer-gpu-moe-communication-gap/Overview";
import CapacityMod from "./consumer-gpu-moe-communication-gap/CapacityMod";
import NvlinkGapQuantified from "./consumer-gpu-moe-communication-gap/NvlinkGapQuantified";
import MoeCommunicationSensitivity from "./consumer-gpu-moe-communication-gap/MoeCommunicationSensitivity";
import EngineeringRecovery from "./consumer-gpu-moe-communication-gap/EngineeringRecovery";
import ReleaseGate from "./consumer-gpu-moe-communication-gap/ReleaseGate";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import { consumerMoeFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONSUMER_FIELD_HEAD, CONSUMER_INCIDENT_HEAD, CONSUMER_MECH_HEAD, CONSUMER_NAMES_HEAD, CONSUMER_PATH_HEAD, CONSUMER_WHY_HEAD } from "./consumer-gpu-moe-communication-gap/viz/heads.shorts";
import SplitFitViz from "./consumer-gpu-moe-communication-gap/viz/SplitFitViz";

export default function ConsumerGpuMoeCommunicationGapArticle() {
  return (
    <div className="space-y-12">
      <HardwareTeachOpening
        data={hardwareTeachCases.consumerMoe}
        numbersVisual={<SplitFitViz />}
        incidentVisual={<ShortExplainer spec={CONSUMER_INCIDENT_HEAD} />}
        pathVisual={<ShortExplainer spec={CONSUMER_PATH_HEAD} />}
        whyVisual={<ShortExplainer spec={CONSUMER_WHY_HEAD} />}
        namesVisual={<ShortExplainer spec={CONSUMER_NAMES_HEAD} />}
      />
      <HardwareTeachMechanism data={hardwareTeachCases.consumerMoe} visual={<ShortExplainer spec={CONSUMER_MECH_HEAD} />}>
        <Overview />
        <CapacityMod />
        <NvlinkGapQuantified />
        <MoeCommunicationSensitivity />
        <EngineeringRecovery />
        <ReleaseGate />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={consumerMoeFieldLab} visual={<ShortExplainer spec={CONSUMER_FIELD_HEAD} />} />
    </div>
  );
}
