import Overview from "./network/Overview";
import Ethernet from "./network/Ethernet";
import HardwareFieldLab from "./HardwareFieldLab";
import HardwareTeachOpening from "./HardwareTeachOpening";
import HardwareTeachMechanism from "./HardwareTeachMechanism";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NET_INCIDENT_SHORT, NET_PATH_SHORT, NET_NUMBER_SHORT, NET_WHY_SHORT, NET_NAMES_SHORT, NET_MECHANISM_SHORT } from "./network/viz/teachHeads.shorts";
import { networkHwFieldLab, networkTeachCase } from "./network/hwNetworkData";
import { NET_LAB_SHORT } from "./network/viz/fieldLab.shorts";

export default function NetworkArticle() {
  return (
    <>
      <p className="mb-10 border-l-2 border-primary pl-4 text-lg font-semibold leading-8 text-foreground">
        서버 네트워크를 고를 때는 포트의 최대 속도와 실제 전송 시간을 함께 본다.
        정상일 때와 장애가 났을 때 각각 실제 데이터를 보내고
        전송 시간의 p99가 약속한 범위에 드는지 확인한다.
      </p>
      <HardwareTeachOpening data={networkTeachCase}
        incidentVisual={<ShortExplainer spec={NET_INCIDENT_SHORT} />}
        pathVisual={<ShortExplainer spec={NET_PATH_SHORT} />}
        numbersVisual={<ShortExplainer spec={NET_NUMBER_SHORT} />}
        whyVisual={<ShortExplainer spec={NET_WHY_SHORT} />}
        namesVisual={<ShortExplainer spec={NET_NAMES_SHORT} />}
      />
      <HardwareTeachMechanism data={networkTeachCase} visual={<ShortExplainer spec={NET_MECHANISM_SHORT} />}>
        <Overview />
        <Ethernet />
      </HardwareTeachMechanism>
      <HardwareFieldLab data={networkHwFieldLab} visual={<ShortExplainer spec={NET_LAB_SHORT} />} />
    </>
  );
}
