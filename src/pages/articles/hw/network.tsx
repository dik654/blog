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
        한 문장 답: 서버 네트워크를 고르는 기준은 가장 큰 포트 숫자가 아니다.
        실제 traffic이 정상 상태와 장애 상태의 경로를 지난 뒤에도 payload를
        약속한 p99 안에 끝내는지를 본다.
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
