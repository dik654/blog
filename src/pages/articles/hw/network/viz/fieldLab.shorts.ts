import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { fieldLabScenes } from "../../fieldLabHead.ts";

/** 본문 대응: 현장 드릴 절(#field-lab) 머리 그림. 값은 그 절의 확인 원장과 예시 출력에서 가져왔다(실측 아님). */
export const NET_LAB_SHORT: ShortExplainerSpec = {
  id: "net-lab",
  tag: "현장 드릴",
  question: "어느 층에서 샐까?",
  scenes: fieldLabScenes({
    boxes: {
      items: ["네 층", "link~앱"],
      command: ["ethtool·ip", "ss·iperf3"],
      normal: ["400000Mb/s", "CRC 증가 0"],
      failure: ["100000Mb/s", "CRC +8240"],
      action: ["물리부터", "cable·FEC"],
    },
    scenes: [
      { label: "명령", title: "한 흐름을 link부터 앱까지 잇는다", subtitle: "실행 전후의 차이를 본다", takeaway: "**네 층**의 값을 **ethtool·ip**부터 읽는다", narration: "link, L3, transport, 앱의 네 층을 ethtool·ip와 ss·iperf3로 읽는다. iperf3는 자신이 가진 두 끝 사이에서만 돌린다.", mentions: ["네 층", "ethtool·ip", "ss·iperf3"] },
      { label: "정상", title: "속도가 맞고 오류가 늘지 않는다", subtitle: "400Gb/s link", takeaway: "**400000Mb/s**에 **CRC 증가 0**이면 기준과 견준다", narration: "속도가 400000Mb/s이고 FEC가 RS이며 CRC 증가 0, 재전송도 거의 0이면 같은 병렬 수의 기준값과 비교한다.", mentions: ["400000Mb/s", "CRC 증가 0"] },
      { label: "실패", title: "낮은 속도와 CRC 오류가 함께 보인다", subtitle: "기대는 400000Mb/s", takeaway: "**100000Mb/s**는 앱 tuning으로 풀 문제가 아니다", narration: "기대와 달리 100000Mb/s로 맺어지고 CRC +8240, TCP 재전송 +1912가 늘었다.", mentions: ["100000Mb/s", "CRC +8240"] },
      { label: "조치", title: "앱 조정을 멈추고 아래 층을 고친다", subtitle: "optic·port·협상 속도", takeaway: "**물리부터** 고친 뒤 다시 잰다", narration: "optic·cable·port 설정·FEC·협상 속도를 물리부터 고친다.", mentions: ["물리부터"] },
    ],
  }),
};
