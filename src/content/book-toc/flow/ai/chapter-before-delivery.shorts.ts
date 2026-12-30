import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 3부 9장 장비를 들이기 전에 확인한다) 흐름. 부 층 9장 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "2권 추론 › 클러스터 › 들이기 전"이다.
 * 장면 i ↔ 본문 글: gpu/datacenter-site-readiness, gpu/hw-power-cooling (맨 앞 장면은 도입, target null).
 * 숫자는 해당 글의 설명용 가정 값이다.
 * 무대 틀: 서버 랙은 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "클러스터", "들이기 전"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, label = "서버 랙"): ShortNode => N("req", label, role, C[0], R[0], "accent");
const SITE = (role: string, tone: ShortNode["tone"]): ShortNode => N("site", "현장 준비", role, C[1], R[0], tone);
const POWER = (role: string, tone: ShortNode["tone"]): ShortNode => N("power", "전력·냉각", role, C[1], R[1], tone);

export const BEFORE_DELIVERY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-before-deliv",
  tag: "9장 들이기 전",
  question: "오기 전에 뭘 확인하나?",
  scenes: [
    {
      label: "도착",
      title: "서버 랙이 건물 안에 들어갈지부터 확인한다",
      subtitle: "장의 흐름: 자리, 그다음 열",
      diagram: { nodes: [REQ("건물에 반입"), SITE("놓을 수 있나", "muted"), POWER("버틸 수 있나", "muted")], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**서버 랙**을 들일 수 있어도 전력과 냉각이 부족하면 가동할 수 없다",
      narration: "서버 랙을 주문하기 전에 건물을 먼저 본다. 현장 준비에서 놓을 자리를 확인하고, 전력·냉각에서 켠 뒤에도 버티는지 계산한다.",
      mentions: ["서버 랙", "현장 준비", "전력·냉각"],
    },
    {
      label: "자리",
      title: "1,400 kg 랙은 바닥 0.72 m²를 누른다",
      subtitle: "첫 글 · 데이터센터 현장 준비",
      diagram: {
        nodes: [REQ("무게 1,400 kg"), SITE("반입·바닥", "accent"), POWER("버틸 수 있나", "muted"), N("load", "바닥 하중", "1,944 kg/m²", C[0], R[1], "store")],
        edges: [{ from: "req", to: "site" }, { from: "site", to: "load" }],
        pulses: [{ from: "req", to: "site", kind: "request" }],
        zoom: ZOOM,
        highlight: ["site", "load"],
      },
      takeaway: "**바닥 하중**이 허용치를 넘으면 그대로는 못 놓는다",
      narration: "서버 랙 무게를 1,400 kg으로 가정하면 0.72 m² 바닥에 실리는 바닥 하중은 약 1,944 kg/m²다. 현장 준비는 이 값과 반입 경로, 전력, 냉각을 건물의 허용치와 맞춰 본다.",
      mentions: ["바닥 하중", "현장 준비", "서버 랙", "1,400 kg"],
      textOnly: ["0.72 m²"],
    },
    {
      label: "열",
      title: "전원 경로 하나가 끊겨도 랙은 돌아야 한다",
      subtitle: "둘째 글 · 서버 전력·냉각",
      diagram: {
        nodes: [REQ("랙에 설치", "GPU 서버"), SITE("반입·바닥", "muted"), POWER("먹은 만큼 열", "accent"), N("load", "바닥 하중", "1,944 kg/m²", C[0], R[1], "muted"), N("room", "남는 전력", "12−10.5=1.5kW", C[1], R[2], "store")],
        edges: [{ from: "req", to: "power" }, { from: "power", to: "room" }],
        pulses: [{ from: "req", to: "power", kind: "request" }, { from: "power", to: "room", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["power", "room"],
      },
      takeaway: "**남는 전력**은 경로 하나를 잃은 상태에서 센다",
      narration: "GPU 서버가 쓴 전력은 거의 모두 열이 되므로 전력·냉각을 함께 본다. 남은 경로가 12 kW를 허용하고 랙의 p95 부하가 10.5 kW라면 남는 전력은 1.5 kW다. 요청이 몰리는 시간에도 이 여유가 있는지는 실측으로 확인해야 한다.",
      mentions: ["전력·냉각", "남는 전력", "GPU 서버"],
    },
  ],
};
