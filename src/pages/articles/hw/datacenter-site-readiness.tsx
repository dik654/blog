import Overview from "./datacenter-site-readiness/Overview";
import CoolingType from "./datacenter-site-readiness/CoolingType";
import PowerSizing from "./datacenter-site-readiness/PowerSizing";
import FloorLoad from "./datacenter-site-readiness/FloorLoad";
import Seismic from "./datacenter-site-readiness/Seismic";
import ReadinessGate from "./datacenter-site-readiness/ReadinessGate";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SITE_INCIDENT_SHORT, SITE_PATH_SHORT, SITE_NUMBER_SHORT, SITE_WHY_SHORT, SITE_NAMES_SHORT, SITE_MECHANISM_SHORT } from "./datacenter-site-readiness/viz/teachHeads.shorts";
import { siteReadinessFieldLab } from "./hardwareFieldLabs";
import { hardwareTeachCases } from "./hardwareTeachCases";
import { SITE_LAB_SHORT } from "./datacenter-site-readiness/viz/fieldLab.shorts";

/**
 * 랙에 들어가는지는 무게와 냉각으로 먼저 갈린다
 *
 * 하중·내진 수치는 계산 방법을 보여 주기 위한 예시이며 실제 판정은 도면과 담당 확인이 필요하다.
 */
export default function DatacenterSiteReadinessArticle() {
  return (
    <div className="space-y-16">
      <HardwareTeachOpening data={hardwareTeachCases.siteReadiness}
        incidentVisual={<ShortExplainer spec={SITE_INCIDENT_SHORT} />}
        pathVisual={<ShortExplainer spec={SITE_PATH_SHORT} />}
        numbersVisual={<ShortExplainer spec={SITE_NUMBER_SHORT} />}
        whyVisual={<ShortExplainer spec={SITE_WHY_SHORT} />}
        namesVisual={<ShortExplainer spec={SITE_NAMES_SHORT} />}
      />
      <HardwareTeachMechanism data={hardwareTeachCases.siteReadiness} visual={<ShortExplainer spec={SITE_MECHANISM_SHORT} />}>
        <Overview />
        <FloorLoad />
        <Seismic />
        <PowerSizing />
        <CoolingType />
        <ReadinessGate />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={siteReadinessFieldLab} visual={<ShortExplainer spec={SITE_LAB_SHORT} />} />
    </div>
  );
}
