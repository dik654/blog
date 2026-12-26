import RouteIntro from "./gpu-interconnects/RouteIntro";
import Interconnect from "./network/Interconnect";
import HardwareFieldLab from "./gpu-interconnects/HardwareFieldLab";
import HardwareTeachOpening from "./gpu-interconnects/HardwareTeachOpening";
import HardwareTeachMechanism from "./gpu-interconnects/HardwareTeachMechanism";
import { interconnectFieldLab } from "./gpu-interconnects/fieldLab";
import { interconnectCase } from "./gpu-interconnects/teachCase";
import InterconnectBarrierViz from "./network/viz/InterconnectBarrierViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PATH_HEAD_SHORT } from "./gpu-interconnects/viz/sectionHeads.shorts";
import { IC_INCIDENT_SHORT, IC_MECH_SHORT, IC_NAMES_SHORT, IC_WHY_SHORT } from "./gpu-interconnects/viz/teachHeads.shorts";
import { IC_LAB_SHORT } from "./gpu-interconnects/viz/fieldLab.shorts";

export default function GpuInterconnectsArticle() {
  return <article><HardwareTeachOpening data={interconnectCase} pathVisual={<ShortExplainer spec={PATH_HEAD_SHORT} />} numbersVisual={<InterconnectBarrierViz />} incidentVisual={<ShortExplainer spec={IC_INCIDENT_SHORT} />} whyVisual={<ShortExplainer spec={IC_WHY_SHORT} />} namesVisual={<ShortExplainer spec={IC_NAMES_SHORT} />} /><HardwareTeachMechanism data={interconnectCase} visual={<ShortExplainer spec={IC_MECH_SHORT} />}><RouteIntro /><Interconnect /></HardwareTeachMechanism><HardwareFieldLab data={interconnectFieldLab} visual={<ShortExplainer spec={IC_LAB_SHORT} />} /></article>;
}
