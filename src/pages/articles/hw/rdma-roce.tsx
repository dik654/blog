import Intro from "./rdma-roce/Intro";
import RDMA from "./network/RDMA";
import HardwareFieldLab from "./rdma-roce/FieldLab";
import HardwareTeachOpening from "./rdma-roce/Opening";
import HardwareTeachMechanism from "./rdma-roce/Mechanism";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_INCIDENT_SHORT, RDMA_MECH_SHORT, RDMA_NAMES_SHORT, RDMA_NUMBER_SHORT, RDMA_PATH_SHORT, RDMA_WHY_SHORT } from "./rdma-roce/viz/teachHeads.shorts";
import { rdmaFieldLab, rdmaTeachCase } from "./rdma-roce/data";
import { RDMA_LAB_SHORT } from "./rdma-roce/viz/fieldLab.shorts";

export default function RdmaRoceArticle() {
  return <article><HardwareTeachOpening data={rdmaTeachCase} incidentVisual={<ShortExplainer spec={RDMA_INCIDENT_SHORT} />} pathVisual={<ShortExplainer spec={RDMA_PATH_SHORT} />} numbersVisual={<ShortExplainer spec={RDMA_NUMBER_SHORT} />} whyVisual={<ShortExplainer spec={RDMA_WHY_SHORT} />} namesVisual={<ShortExplainer spec={RDMA_NAMES_SHORT} />} /><HardwareTeachMechanism data={rdmaTeachCase} visual={<ShortExplainer spec={RDMA_MECH_SHORT} />}><Intro /><RDMA /></HardwareTeachMechanism><HardwareFieldLab data={rdmaFieldLab} visual={<ShortExplainer spec={RDMA_LAB_SHORT} />} /></article>;
}
