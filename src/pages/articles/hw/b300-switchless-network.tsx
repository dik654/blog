import Addressing from "./b300-switchless-network/Addressing";
import Measurement from "./b300-switchless-network/Measurement";
import Nccl from "./b300-switchless-network/Nccl";
import Operations from "./b300-switchless-network/Operations";
import Overview from "./b300-switchless-network/Overview";
import Ports from "./b300-switchless-network/Ports";
import Topology from "./b300-switchless-network/Topology";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { B300_FIELD_HEAD, B300_INCIDENT_HEAD, B300_MECH_HEAD, B300_NAMES_HEAD, B300_NUMBER_HEAD, B300_PATH_HEAD, B300_WHY_HEAD } from "./b300-switchless-network/viz/heads.shorts";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import {
  b300SwitchlessFieldLab,
  b300SwitchlessTeachCase,
} from "./b300-switchless-network/teachData";

export default function B300SwitchlessNetworkArticle() {
  return (
    <div className="space-y-12">
      <HardwareTeachOpening
        data={b300SwitchlessTeachCase}
        incidentVisual={<ShortExplainer spec={B300_INCIDENT_HEAD} />}
        pathVisual={<ShortExplainer spec={B300_PATH_HEAD} />}
        numbersVisual={<ShortExplainer spec={B300_NUMBER_HEAD} />}
        whyVisual={<ShortExplainer spec={B300_WHY_HEAD} />}
        namesVisual={<ShortExplainer spec={B300_NAMES_HEAD} />}
      />
      <HardwareTeachMechanism data={b300SwitchlessTeachCase} visual={<ShortExplainer spec={B300_MECH_HEAD} />}>
        <Overview />
        <Ports />
        <Topology />
        <Addressing />
        <Nccl />
        <Measurement />
        <Operations />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={b300SwitchlessFieldLab} visual={<ShortExplainer spec={B300_FIELD_HEAD} />} />
    </div>
  );
}
