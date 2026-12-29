// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts, 장면 5 why-parts, 장면 6 names, 장면 7 byzantine-model, 장면 8 faulty-threshold, 장면 9 timing-source, 장면 10 safety-liveness
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 합의", "1부 거래 순서", "2장 기록 선택"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc84",
  tag: "장애 가정",
  question: "서로 다른 두 답이 다 맞을까?",
  scenes: [
    {
      label: "충돌",
      title: "같은 주문에 두 가지 답이 왔다",
      subtitle: "주문 7의 처리 결과 (가정)",
      diagram: trace([["서로 다른 답", "승인과 취소"], ["주문 7", "같은 대상"], ["승인 X", "결정 후보"], ["취소 Y", "다른 결정 후보"], ["안전 조건", "둘 다 확정 금지"]]),
      takeaway: "**주문 7**에서 승인 X와 취소 Y가 모두 확정되면 장부가 갈린다",
      narration: "주문 7을 두고 서로 다른 답이 왔다. 한쪽이 승인 X를, 다른 쪽이 취소 Y를 확정하는 일은 막아야 한다. 그렇다면 누구의 표를 몇 개 모아야 할까?",
      mentions: ["주문 7", "승인 X", "취소 Y"],
    },
    {
      label: "증거",
      title: "찬성한다는 답을 셀 준비를 한다",
      subtitle: "같은 주문과 단계",
      diagram: trace([["대표의 제안", "승인 X"], ["서명 확인", "누가 보냈나"], ["대상 확인", "무엇에 동의했나"], ["사람 수", "중복 없이 셈"], ["동의의 근거", "다음 대표에게"]]),
      takeaway: "**서명 확인**과 대상 확인이 끝나면 서로 다른 사람의 표를 센다",
      narration: "대표의 제안에 누가 동의했는지 서명 확인을 거친다. 대상 확인을 마친 뒤 같은 사람이 두 번 보낸 표는 하나로 센다. 이렇게 모은 근거는 대표를 바꿔도 필요하다.",
      mentions: ["대표의 제안", "서명 확인", "대상 확인"],
    },
    {
      label: "인원",
      title: "두 표에서 세 표로 올리면 무엇이 달라질까?",
      subtitle: "D만 두 후보에 동의 (가정)",
      diagram: trace([["두 표씩", "A·D와 B·D"], ["공통 한 명", "D만 겹침"], ["세 표씩", "A·B·D와 B·C·D"], ["공통 두 명", "B와 D"], ["B의 약속", "한쪽에만 동의"]]),
      takeaway: "**세 표씩** 얻으려면 D뿐 아니라 B까지 두 후보에 동의해야 한다",
      narration: "두 표씩 모으면 양쪽에 D만 겹칠 수 있다. 세 표씩 모으려면 B도 필요하다. B의 약속을 지키면 두 후보가 동시에 통과하지 못한다.",
      mentions: ["두 표씩", "세 표씩", "B의 약속"],
    },
    {
      label: "대상",
      title: "B가 보낸 표를 어디에 더할까?",
      subtitle: "서명한 내용과 현재 조건 비교",
      diagram: trace([["B의 서명", "보낸 사람"], ["주문 번호", "7"], ["진행 차수", "현재 대표"], ["투표 단계", "같은 단계"], ["동의 대상", "후보 X"], ["한 표 추가", "B 한 번만"]]),
      takeaway: "**주문 번호**부터 동의 대상까지 맞아야 B의 서명을 X의 표로 센다",
      narration: "B의 서명이 있어도 주문 번호가 다르면 X의 표로 쓸 수 없다. 진행 차수와 투표 단계도 확인한다. 모든 조건이 맞더라도 같은 사람이 세 번 보낸 표는 한 번만 센다.",
      mentions: ["B의 서명", "주문 번호", "투표 단계"],
    },
    {
      label: "침묵",
      title: "D가 응답하지 않으면 몇 표가 남을까?",
      subtitle: "네 명의 통신이 늦는 경우",
      diagram: trace([["D의 침묵", "동의하지 않음"], ["남은 사람", "A·B·C"], ["전원 필요", "한 표 부족"], ["세 표 필요", "모을 여지 있음"], ["시간 만료", "대표 교체 검토"]]),
      takeaway: "**D의 침묵**이 계속돼도 세 표가 기준이면 남은 사람끼리 진행할 수 있다",
      narration: "D의 침묵이 이어지면 네 명 모두의 동의를 얻지 못한다. 남은 사람 세 명이 다시 통신할 수 있다면 세 표를 모을 기회가 있다. 시간 만료로 기존 약속이 사라지지는 않는다.",
      mentions: ["D의 침묵", "남은 사람", "시간 만료"],
    },
    {
      label: "규칙",
      title: "D는 말을 바꾸고 B는 앞선 약속을 지킨다",
      subtitle: "허용할 장애와 지킬 규칙",
      diagram: trace([["비잔틴 장애", "D는 임의로 행동"], ["정족수", "서로 다른 세 명"], ["인증서", "모은 표의 증거"], ["잠금", "약속을 기억"], ["안전성", "모순된 확정 방지"]]),
      takeaway: "**인증서**를 바탕으로 잠금을 지켜야 정족수의 겹침이 의미가 있다",
      narration: "비잔틴 장애가 있으면 D는 두 후보에 서명할 수 있다. B는 정족수가 모은 인증서를 보고 잠금을 지킨다. 통신이 회복되면 결국 결정해야 한다는 진행성도 따로 살핀다.",
      mentions: ["비잔틴 장애", "인증서", "잠금"],
    },
    {
      label: "발신자",
      title: "D가 보낸 두 표의 서명이 모두 맞는다",
      subtitle: "한 차수에서 두 후보를 지지",
      diagram: trace([["A가 본 표", "D가 X에 동의"], ["C가 본 표", "D가 Y에 동의"], ["발신자 확인", "둘 다 D"], ["내용 비교", "X와 Y"], ["판정", "모순의 증거"]]),
      takeaway: "**발신자 확인**을 통과해도 D가 정직하다는 보장은 없다",
      narration: "A가 본 표와 C가 본 표의 서명은 모두 유효하다. 발신자 확인을 마치고 내용을 비교해야 같은 D가 모순되는 두 표를 냈다는 사실이 드러난다.",
      mentions: ["A가 본 표", "C가 본 표", "발신자 확인"],
    },
    {
      label: "계산",
      title: "네 명 중 세 명씩 고르면 둘 이상 겹친다",
      subtitle: "n = 4, f = 1, q = 3",
      diagram: trace([["두 집합 크기", "3 + 3 = 6"], ["전체 사람 수", "4"], ["최소 겹침", "6 − 4 = 2"], ["장애 상한", "1명"], ["정직한 사람", "최소 1명 겹침"]]),
      takeaway: "**최소 겹침**이 장애 상한을 넘으므로 정직한 사람이 양쪽에 남는다",
      narration: "최소 겹침은 두 표 묶음의 크기를 더한 뒤 전체 사람 수를 빼서 구한다. 두 명이 겹쳐도 장애 상한은 한 명이다. 그러니 겹친 두 사람이 모두 거짓말을 할 수는 없다.",
      mentions: ["최소 겹침", "장애 상한"],
    },
    {
      label: "분리",
      title: "두 명씩 갈라졌을 때 결정을 멈춘다",
      subtitle: "통신이 회복되기 전",
      diagram: trace([["통신 분리", "A·B와 C·D"], ["한쪽의 표", "최대 2"], ["필요한 표", "3"], ["결정 보류", "충돌을 막음"], ["통신 회복", "다시 표를 모음"]]),
      takeaway: "**결정 보류**와 충돌하는 확정은 다르다. 필요한 표를 두 표로 낮추지 않는다",
      narration: "한쪽의 표가 두 개뿐이면 필요한 표를 다 모을 수 없다. 결정 보류 때문에 진행은 늦어져도 충돌을 허용하지 않는다. 통신 회복 뒤의 진행은 별도로 확인한다.",
      mentions: ["필요한 표", "결정 보류", "통신 회복"],
    },
    {
      label: "교체",
      title: "새 대표에게 어떤 기록을 넘길까?",
      subtitle: "대기 시간이 끝난 뒤",
      diagram: trace([["대표 D", "응답이 없음"], ["차수 변경", "만료 알림을 모음"], ["기존 근거", "모아 둔 표"], ["각자의 잠금", "풀 수 있는 조건"], ["새 대표", "안전한 후보 제안"]]),
      takeaway: "**새 대표**도 기존 근거와 각자의 잠금을 확인해야 한다",
      narration: "기존 근거와 각자의 잠금을 새 대표에게 전한다. 차수가 올랐다는 이유만으로 잠금을 지우지는 않는다. 안전하게 다른 후보를 받아들일 수 있는 조건은 프로토콜이 정한다.",
      mentions: ["기존 근거", "각자의 잠금", "새 대표"],
    },
  ],
};
