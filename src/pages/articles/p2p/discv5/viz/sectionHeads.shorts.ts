import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const V5_BEGIN: ShortExplainerSpec = {
  id: "pn-vstart",
  tag: "첫 질의",
  question: "R₁은 언제 전달될까?",
  scenes: [
    {
      label: "첫 패킷",
      title: "질문과 첫 패킷을 구분한다",
      subtitle: "세션이 없는 경우",
      diagram: trace(
        ["Alice", "질문 R₁"], ["보류", "N₀로 기억"],
        ["첫 패킷", "무작위 값"]),
      takeaway: "**첫 패킷**을 보내도 질문은 아직 보류 중이다",
      narration: "Alice는 질문 R₁을 보관한다. 첫 패킷 본문에는 무작위 값이 들어간다.",
      mentions: ["Alice", "첫 패킷", "질문 R₁"],
    },
    {
      label: "확인",
      title: "Bob이 N₀를 돌려준다",
      subtitle: "WHOAREYOU",
      diagram: trace(
        ["Alice", "질문 R₁"], ["보류", "N₀로 기억"],
        ["첫 패킷", "무작위 값"], ["Bob", "N₀로 확인"],
        ["기록 번호", "7번 보유"]),
      takeaway: "**N₀**가 돌아오면 어떤 질문을 보낼지 안다",
      narration: "Bob이 N₀와 새 확인 값, 가지고 있는 기록 번호 7을 보낸다. Alice는 N₀로 질문 R₁을 찾는다.",
      mentions: ["Bob", "N₀", "기록 번호"],
    },
    {
      label: "질문",
      title: "신원 증명과 질문을 같이 보낸다",
      subtitle: "서명된 8번 기록 첨부",
      diagram: trace(
        ["Alice", "질문 R₁"], ["확인 요청", "N₀ 대조"],
        ["기록 번호", "7번과 8번"], ["핸드셰이크", "암호화한 R₁"],
        ["Bob", "검증 후 처리"], ["NODES", "응답"]),
      takeaway: "**핸드셰이크** 본문에 R₁을 넣는다",
      narration: "Alice가 8번 기록을 첨부하고 핸드셰이크로 R₁을 보낸다. Bob은 신원과 메시지를 확인한 뒤 NODES로 답한다.",
      mentions: ["Alice", "핸드셰이크", "NODES"],
    },
  ],
};

export const V5_TALK: ShortExplainerSpec = {
  id: "pn-vtalk",
  tag: "짧은 요청",
  question: "빈 답은 무슨 뜻일까?",
  scenes: [
    {
      label: "요청",
      title: "작은 질문을 보내 본다",
      subtitle: "패킷 전체 1280바이트 이내",
      diagram: trace(
        ["TALKREQ", "요청 ID"], ["프로토콜", "이름 표시"],
        ["요청 내용", "크기 제한"]),
      takeaway: "**TALKREQ**에 프로토콜과 요청 내용을 담는다",
      narration: "요청 ID와 프로토콜, 요청 내용을 한 패킷에 담는다. 패킷 전체가 1280바이트 이하여야 한다.",
      mentions: ["요청 ID", "프로토콜", "요청 내용"],
    },
    {
      label: "지원",
      title: "Bob이 프로토콜을 안다",
      subtitle: "응용 계층 처리",
      diagram: trace(
        ["TALKREQ", "요청 ID"], ["프로토콜", "지원함"],
        ["요청 내용", "처리 함수"], ["응답 데이터", "처리 결과"],
        ["TALKRESP", "같은 ID"]),
      takeaway: "**TALKRESP**는 같은 요청 ID를 돌려준다",
      narration: "프로토콜을 알면 처리 함수의 결과가 응답 데이터가 된다. TALKRESP는 그 결과를 같은 요청 ID와 함께 보낸다.",
      mentions: ["프로토콜", "응답 데이터", "TALKRESP"],
    },
    {
      label: "미지원",
      title: "Bob이 프로토콜을 모른다",
      subtitle: "무응답과 구분",
      diagram: trace(
        ["TALKREQ", "요청 ID"], ["프로토콜", "지원 안 함"],
        ["요청 내용", "처리 안 함"], ["응답 데이터", "빈 값"],
        ["TALKRESP", "같은 ID"]),
      takeaway: "모르는 **프로토콜**에는 빈 답을 보낸다",
      narration: "TALKRESP의 응답 데이터가 비어 있어도 답은 도착했다. 프로토콜이 지원되는지와 이후 연결은 따로 확인한다.",
      mentions: ["프로토콜", "TALKRESP", "응답 데이터"],
    },
  ],
};

export const V5_MOVE: ShortExplainerSpec = {
  id: "pn-vmove",
  tag: "주소 변경",
  question: "같은 ID면 같은 세션일까?",
  scenes: [
    {
      label: "저장",
      title: "세션을 어떤 값으로 찾을까?",
      subtitle: "주소 이동 전",
      diagram: trace(
        ["Alice", "노드 ID"], ["IP 주소", "기존 값"],
        ["UDP 포트", "기존 값"], ["저장한 세션", "세 값 일치"]),
      takeaway: "**노드 ID**와 IP 주소, UDP 포트를 함께 본다",
      narration: "저장한 세션을 찾는 기준은 Alice의 노드 ID와 IP 주소, UDP 포트다.",
      mentions: ["노드 ID", "IP 주소", "UDP 포트"],
    },
    {
      label: "이동",
      title: "Alice가 네트워크를 옮겼다",
      subtitle: "IP가 바뀐 예시",
      diagram: trace(
        ["Alice", "같은 노드 ID"], ["IP 주소", "새 값"],
        ["UDP 포트", "기존 값"], ["저장한 세션", "주소 불일치"]),
      takeaway: "바뀐 **IP 주소**로는 기존 세션을 쓸 수 없다",
      narration: "Alice의 노드 ID가 그대로여도 IP 주소가 다르면 저장한 세션과 맞지 않는다.",
      mentions: ["Alice", "IP 주소", "저장한 세션"],
    },
    {
      label: "재확인",
      title: "Bob이 새 주소를 확인한다",
      subtitle: "예전 키는 쓰지 않는다",
      diagram: trace(
        ["Alice", "같은 노드 ID"], ["IP 주소", "새 값"],
        ["UDP 포트", "기존 값"], ["저장한 세션", "주소 불일치"],
        ["WHOAREYOU", "새 확인 요청"]),
      takeaway: "**WHOAREYOU**로 새 주소에서 다시 시작한다",
      narration: "Bob은 Alice의 새 IP 주소에서 온 패킷에 이전 키를 쓰지 않는다. WHOAREYOU를 보내 다시 확인한다.",
      mentions: ["Alice", "IP 주소", "WHOAREYOU"],
    },
  ],
};
