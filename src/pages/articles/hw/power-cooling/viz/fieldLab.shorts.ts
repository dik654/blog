import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { fieldLabScenes } from "../../fieldLabHead.ts";

/** 본문 대응: 현장 드릴 절(#field-lab) 머리 그림. 값은 그 절의 확인 원장과 예시 출력에서 가져왔다(실측 아님). */
export const POWER_LAB_SHORT: ShortExplainerSpec = {
  id: "power-lab",
  tag: "현장 드릴",
  question: "총량이 남으면 될까?",
  scenes: fieldLabScenes({
    boxes: {
      items: ["네 곳", "node~고장"],
      command: ["BMC·PDU", "같은 1분"],
      normal: ["14.4kW", "랙 61.2kW"],
      failure: ["feed A 92%", "B는 41%"],
      action: ["부하 이동", "냉각 조사"],
    },
    scenes: [
      { label: "명령", title: "같은 시간 구간의 계측을 나란히 놓는다", subtitle: "ipmitool · Redfish · 랙 PDU", takeaway: "**네 곳**의 값을 **BMC·PDU**에서 읽는다", narration: "node, 랙, 냉각, 고장의 네 곳을 본다. BMC·PDU와 냉각 sensor를 같은 1분 구간으로 내보낸다.", mentions: ["네 곳", "BMC·PDU", "같은 1분"] },
      { label: "정상", title: "DC와 AC를 구분해 차이를 검산한다", subtitle: "유량은 설계 범위 안", takeaway: "node **14.4kW**와 **랙 61.2kW**는 재는 곳이 다르다", narration: "node DC 평균 14.4kW, 최대 18.8kW이고 랙 61.2kW(AC)다. 물 30/40C와 유량이 설계 범위 안이면 변환 손실과 부가 부하를 넣어 검산한다.", mentions: ["14.4kW", "랙 61.2kW"] },
      { label: "실패", title: "평균에 여유가 있어도 전원 한쪽에 부하가 쏠린다", subtitle: "return 온도 상승 · 유량 미달", takeaway: "**feed A 92%**는 총량으로는 안 보인다", narration: "breaker 정격 대비 feed A 92%, B는 41%이고 return 온도가 오르며 유량이 기준보다 낮다.", mentions: ["feed A 92%", "B는 41%"] },
      { label: "조치", title: "불균형과 냉각을 따로 처리한다", subtitle: "서로 다른 실패", takeaway: "**부하 이동**과 **냉각 조사**를 함께 한다", narration: "부하 이동으로 feed 불균형을 풀고 유량 저하는 냉각 조사로 원인을 찾는다.", mentions: ["부하 이동", "냉각 조사"] },
    ],
  }),
};
