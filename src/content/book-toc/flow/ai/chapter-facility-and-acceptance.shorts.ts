import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 3부 12장 시설에 올리고 검수한다) 흐름. 부 층 12장 칸(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이다.
 * 장면 i ↔ 본문 절: b300-rack-power-cooling, ai-infrastructure-commissioning-acceptance (분류 gpu, 맨 앞 장면은 도입). 전력은 공개 planning 값, 검수 수량은 글의 설명용 가정이다.
 * 무대 틀: GPU 서버는 부 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "클러스터", "시설·검수"], origin: { x: 66, y: 173 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent", label = "GPU 서버"): ShortNode => ({ id: "req", label, role, x: C[0], y: R[0], tone });
const A1 = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "전력·냉각", role, x: C[1], y: R[0], tone });
const A2 = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "검수", role, x: C[1], y: R[1], tone });

export const FACILITY_AND_ACCEPTANCE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-facility",
  tag: "12장 시설·검수",
  question: "넘겨받으려면 무엇을 보나?",
  scenes: ([
    {
      label: "반입",
      title: "고른 서버 16대를 랙에 올릴 차례다",
      subtitle: "올리고 시험해 넘겨받는다",
      diagram: {
        nodes: [REQ("16대 배치"), A1("랙에 올림"), A2("시험과 서명")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**GPU 서버**를 인수하기 전에 **전력·냉각**과 **검수**가 남았다",
      narration: "GPU 서버와 배치 방식을 골라도 바로 운영에 들어가기는 어렵다. 먼저 랙의 전력·냉각이 버티는지 계산하고, 그다음 검수로 약속한 동작을 확인한다.",
      mentions: ["GPU 서버", "전력·냉각", "검수"],
    },
    {
      label: "랙",
      title: "16대의 열은 평균 232kW, 피크 304kW다",
      subtitle: "B300 128 GPU 전력·냉각",
      diagram: {
        nodes: [REQ("16대 배치", "base"), A1("평균 232kW", "accent"), A2("시험과 서명")],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**전력·냉각**은 **평균 232kW**와 피크를 함께 본다",
      narration: "NVIDIA 공개 값으로 16대를 더하면 평균 232kW, 피크 304kW이고 4대씩 넣는 안에서는 랙 하나가 피크 76kW다. 전력은 거의 모두 열이 되므로 전력·냉각을 한 장부에 적고, 급전 하나를 잃어도 버티는지 따진다. 그래야 GPU 서버를 계속 가동할 수 있다.",
      mentions: ["전력·냉각", "평균 232kW", "GPU 서버"],
    },
    {
      label: "검수",
      title: "전원이 켜져도 증거가 없으면 인수하지 않는다",
      subtitle: "AI 인프라 구축·검수",
      diagram: {
        nodes: [REQ("GPU 클러스터", "base", "검수 대상"), A1("평균 232kW", "base"), A2("증거 64개부터", "accent")],
        edges: [{ from: "req", to: "a1" }, { from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**검수**는 **증거 64개부터** 모아 서명으로 닫는다",
      narration: "16노드 각각에서 네 묶음씩 남기면 노드 단위 결과만 최소 64개이고, 노드 사이 통신과 전력·냉각 고장 시험은 따로 더한다. 검수 대상은 GPU 클러스터 전체다. 명령·버전·합격 문턱·결과를 한 줄로 기록하고 시험을 통과하면 인수한다.",
      mentions: ["검수", "증거 64개부터", "검수 대상"],
    },
  ] satisfies ShortScene[]).map(withBranches("facility-and-acceptance")),
};
