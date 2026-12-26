import Intro from "./gpu-collective-network/Intro";
import InfiniBand from "./network/InfiniBand";
import HardwareFieldLab from "./gpu-collective-network/FieldLab";
import HardwareTeachOpening from "./gpu-collective-network/Opening";
import HardwareTeachMechanism from "./gpu-collective-network/Mechanism";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COLL_INCIDENT_SHORT, COLL_MECH_SHORT, COLL_NAMES_SHORT, COLL_PATH_SHORT, COLL_WHY_SHORT } from "./gpu-collective-network/viz/teachHeads.shorts";
import { collectiveFieldLab, collectiveTeachCase } from "./gpu-collective-network/data";
import SlowestRankWaitViz from "./network/viz/SlowestRankWaitViz";
import { COLL_LAB_SHORT } from "./gpu-collective-network/viz/fieldLab.shorts";

export default function GpuCollectiveNetworkArticle() {
  return <article><HardwareTeachOpening data={collectiveTeachCase} numbersVisual={<SlowestRankWaitViz />} incidentVisual={<ShortExplainer spec={COLL_INCIDENT_SHORT} />} pathVisual={<ShortExplainer spec={COLL_PATH_SHORT} />} whyVisual={<ShortExplainer spec={COLL_WHY_SHORT} />} namesVisual={<ShortExplainer spec={COLL_NAMES_SHORT} />} /><HardwareTeachMechanism data={collectiveTeachCase} visual={<ShortExplainer spec={COLL_MECH_SHORT} />}><Intro /><InfiniBand /></HardwareTeachMechanism><HardwareFieldLab data={collectiveFieldLab} visual={<ShortExplainer spec={COLL_LAB_SHORT} />} /></article>;
}
