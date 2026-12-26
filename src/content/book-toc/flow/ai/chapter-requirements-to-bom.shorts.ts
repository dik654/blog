import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 3부 41장 요구사항을 장비 목록으로 바꾼다) 흐름. 부 층 41장 장면(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로가 "2권 추론 › 클러스터 › 장비 목록"이다.
 * 장면 i ↔ 본문 글: gpu/ai-infrastructure-b300-128-blueprint, gpu/ai-cluster-software-compatibility (맨 앞 장면은 도입, target null).
 * 숫자는 해당 글의 설명용 가정 사례와 공개 기준 구성 값이다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "클러스터", "장비 목록"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "요청 하나", role, C[0], R[0], tone);
const BOM = (role: string, tone: ShortNode["tone"]): ShortNode => N("bom", "설계와 BOM", role, C[1], R[0], tone);
const VER = (role: string, tone: ShortNode["tone"]): ShortNode => N("ver", "버전 맞춤", role, C[1], R[1], tone);

export const REQUIREMENTS_TO_BOM_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-req-bom",
  tag: "41장 장비 목록",
  question: "장비를 어떻게 정하나?",
  scenes: [
    {
      label: "도착",
      title: "돌릴 일에서 거꾸로 장비를 정한다",
      subtitle: "장의 흐름: 수량, 그다음 버전",
      diagram: { nodes: [REQ("돌릴 일이 됨"), BOM("무엇을 몇 개", "muted"), VER("무슨 조합", "muted")], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**가 속한 일이 장비와 버전을 정한다",
      narration: "요청 하나를 몇 초 안에, 동시에 몇 개나 처리할지가 정해져야 장비를 고를 수 있다. 설계와 BOM에서 수량을 펼치고, 버전 맞춤에서 그 장비가 함께 돌 조합을 정한다.",
      mentions: ["요청 하나", "설계와 BOM", "버전 맞춤"],
    },
    {
      label: "수량",
      title: "GPU 128개 주문은 8개짜리 노드 16대가 된다",
      subtitle: "첫 글 · B300 128 GPU 설계",
      diagram: {
        nodes: [REQ("GPU 128개 주문"), BOM("요구에서 발주", "accent"), VER("무슨 조합", "muted"), N("nodes", "연산 노드", "128÷8=16대", C[0], R[1], "store")],
        edges: [{ from: "req", to: "bom" }, { from: "bom", to: "nodes" }],
        pulses: [{ from: "req", to: "bom", kind: "request" }],
        zoom: ZOOM,
        highlight: ["bom", "nodes"],
      },
      takeaway: "**연산 노드** 16대는 시작이고 망·저장·전력이 뒤따른다",
      narration: "B300 GPU 128개를 들이겠다는 가정의 주문에서 연산 노드는 16대다. 설계와 BOM은 여기에 망, 저장, 전력·냉각을 더하고 각 행을 요청 하나의 완료 조건과 시험에 잇는다.",
      mentions: ["연산 노드", "설계와 BOM", "요청 하나", "GPU 128개"],
      textOnly: ["망", "저장"],
    },
    {
      label: "조합",
      title: "16대 가운데 한 대만 달라도 작업이 멈춘다",
      subtitle: "둘째 글 · GPU 클러스터 호환성",
      diagram: {
        nodes: [REQ("16대에 걸친 일"), BOM("요구에서 발주", "muted"), VER("OS부터 NCCL", "accent"), N("nodes", "연산 노드", "128÷8=16대", C[0], R[1], "muted"), N("gate", "작업 시작", "16/16 통과", C[1], R[2], "store")],
        edges: [{ from: "bom", to: "ver" }, { from: "ver", to: "gate" }],
        pulses: [{ from: "bom", to: "ver", kind: "request" }],
        zoom: ZOOM,
        highlight: ["ver", "gate"],
      },
      takeaway: "**작업 시작**은 15대 성공이 아니라 16/16 통과다",
      narration: "커널이나 NIC 펌웨어가 한 대만 달라도 통신 초기화가 멈출 수 있다. 버전 맞춤은 조합을 한 행으로 고정하고 시험하며, 작업 시작은 16대가 모두 통과한 뒤다. 그래야 요청 하나를 맡은 작업이 다 같이 뜬다.",
      mentions: ["버전 맞춤", "작업 시작", "요청 하나", "16/16"],
    },
  ],
};
