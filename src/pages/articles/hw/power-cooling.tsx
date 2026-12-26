import ModernArticle from "./power-cooling/ModernArticle";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { POWER_INCIDENT_SHORT, POWER_PATH_SHORT, POWER_WHY_SHORT, POWER_NAMES_SHORT, POWER_MECHANISM_SHORT } from "./power-cooling/viz/teachHeads.shorts";
import { powerCoolingFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import FeedFailoverViz from "./power-cooling/viz/FeedFailoverViz";
import { POWER_LAB_SHORT } from "./power-cooling/viz/fieldLab.shorts";
export default function PowerCoolingArticle() { return <><HardwareTeachOpening data={hardwareTeachCases.powerCooling} numbersVisual={<FeedFailoverViz />} incidentVisual={<ShortExplainer spec={POWER_INCIDENT_SHORT} />} pathVisual={<ShortExplainer spec={POWER_PATH_SHORT} />} whyVisual={<ShortExplainer spec={POWER_WHY_SHORT} />} namesVisual={<ShortExplainer spec={POWER_NAMES_SHORT} />} /><HardwareTeachMechanism data={hardwareTeachCases.powerCooling} visual={<ShortExplainer spec={POWER_MECHANISM_SHORT} />}><ModernArticle /></HardwareTeachMechanism><HardwareFieldLab data={powerCoolingFieldLab} visual={<ShortExplainer spec={POWER_LAB_SHORT} />} /></>; }
