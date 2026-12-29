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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const CONFLICT: ShortExplainerSpec = {
  id: "bc84-sconflict",
  tag: "같은 주문",
  question: "주문 하나에 결과가 둘이라면?",
  scenes: [
    {
      label: "목록",
      title: "여러 컴퓨터가 주문 목록 하나를 맡는다",
      subtitle: "주문 번호 7 (가정)",
      diagram: trace([["같은 목록", "주문 7을 보관"], ["이번 요청", "처리할 주문"], ["두 후보", "승인 또는 취소"], ["선택할 결과", "하나"]]),
      takeaway: "**같은 목록**을 관리하려면 두 후보 중 같은 하나를 골라야 한다",
      narration: "여러 컴퓨터가 같은 목록을 관리한다. 같은 주문을 두고 두 후보가 나왔을 때 어느 컴퓨터를 보더라도 확정된 답은 같아야 한다.",
      mentions: ["같은 목록", "두 후보"],
    },
    {
      label: "답변",
      title: "한 사람이 서로 다른 답을 보낸다",
      subtitle: "D의 두 메시지 (가정)",
      diagram: trace([["주문 7", "D에게 물음"], ["한쪽의 답", "승인 X"], ["다른 쪽의 답", "취소 Y"], ["함께 비교", "결과가 모순됨"]]),
      takeaway: "**한쪽의 답**과 다른 쪽의 답을 그대로 믿으면 두 기록이 어긋난다",
      narration: "주문 7에 대한 한쪽의 답은 승인이다. 다른 쪽의 답은 취소다. 답을 받은 컴퓨터가 각자 그 말을 믿고 확정하면 같은 서비스를 복제한 뜻이 없어진다.",
      mentions: ["한쪽의 답", "다른 쪽의 답"],
    },
    {
      label: "목표",
      title: "답이 다르다고 계속 기다리기만 할까?",
      subtitle: "두 조건",
      diagram: trace([["서로 다른 말", "즉시 확정 보류"], ["충돌 방지", "두 결과 금지"], ["통신 안정", "결정 조건 회복"], ["진행 필요", "결국 하나를 고름"]]),
      takeaway: "**충돌 방지** 규칙을 지키며 통신 안정 뒤에는 합의를 진행해야 한다",
      narration: "충돌 방지 규칙만 생각하면 줄곧 기다릴 수도 있다. 하지만 통신 안정 뒤에도 결정을 내리지 못하면 주문을 처리할 수 없다.",
      mentions: ["충돌 방지", "통신 안정"],
    },
  ],
};

export const EVIDENCE: ShortExplainerSpec = {
  id: "bc84-sevidence",
  tag: "표를 모으는 법",
  question: "확인한 표를 어떻게 넘길까?",
  scenes: [
    {
      label: "제안",
      title: "대표가 이번에 정할 후보를 제시한다",
      subtitle: "주문 7",
      diagram: trace([["주문 목록", "처리 순서"], ["대표의 제안", "승인 X"], ["동의할 대상", "이번 주문의 X"], ["표의 내용", "대상과 발신자"]]),
      takeaway: "**대표의 제안**으로 동의할 대상이 정해진다",
      narration: "대표의 제안에는 어느 순서에 무엇을 결정할지가 들어 있다. 표를 보낸 사람이 누구인지와 동의할 대상이 정확히 무엇인지를 함께 확인할 수 있어야 한다.",
      mentions: ["대표의 제안", "동의할 대상"],
    },
    {
      label: "확인",
      title: "다시 온 표는 몇 번 셀까?",
      subtitle: "같은 사람이 두 번 보냄",
      diagram: trace([["처음 온 A", "X에 동의"], ["다시 온 A", "이미 센 사람"], ["새로 온 B", "X에 동의"], ["서로 다른 사람", "A와 B"]]),
      takeaway: "**다시 온 A**의 표를 빼야 서로 다른 사람 수를 알 수 있다",
      narration: "표 세 장이 와도 다시 온 A의 표는 더하지 않는다. 서로 다른 사람은 A와 B 두 명뿐이다. 세 명의 동의가 필요한 경우라면 한 명이 더 필요하다.",
      mentions: ["다시 온 A", "서로 다른 사람"],
    },
    {
      label: "인계",
      title: "세 번째 사람의 표가 도착한다",
      subtitle: "A와 B에 D를 더함",
      diagram: trace([["D의 표", "서명 확인"], ["세 사람", "A·B·D"], ["동의 묶음", "X의 증거"], ["대표 교체", "이전 증거 전달"]]),
      takeaway: "**동의 묶음**은 대표 교체 뒤에도 전달해야 할 증거다",
      narration: "세 사람이 X에 동의했다는 근거를 남긴다. 대표 교체 뒤에도 이 동의 묶음을 넘겨야 새 대표가 이전의 판단을 고려할 수 있다.",
      mentions: ["동의 묶음", "대표 교체"],
    },
  ],
};

export const CONTEXT: ShortExplainerSpec = {
  id: "bc84-scontext",
  tag: "서명한 대상",
  question: "B의 서명이면 다 같은 표일까?",
  scenes: [
    {
      label: "주문",
      title: "B가 어느 주문에 동의했을까?",
      subtitle: "주문과 후보 대조",
      diagram: trace([["서명자 B", "누가 동의했나"], ["주문 7", "같은 번호인가"], ["후보 X", "승인에 동의했나"], ["맞는 표", "두 조건 확인"]]),
      takeaway: "**서명자 B**를 확인한 뒤 주문 7과 후보 X에 동의한 표인지 살핀다",
      narration: "서명자 B가 같은 사람이어도 다른 주문에 동의한 표는 쓸 수 없다. 주문 7에 대한 표라 해도 후보 X에 동의했는지 확인한다.",
      mentions: ["서명자 B", "주문 7", "후보 X"],
    },
    {
      label: "단계",
      title: "같은 주문에 보낸 표가 늦게 도착했다",
      subtitle: "진행 차수와 단계 대조",
      diagram: trace([["늦게 온 표", "주문은 일치"], ["이전 차수", "예전 대표의 차례"], ["다른 단계", "같은 종류가 아님"], ["현재 표 수", "그대로 유지"]]),
      takeaway: "**늦게 온 표**가 이전 차수나 다른 단계의 것이라면 지금 표로 더하지 않는다",
      narration: "늦게 온 표를 보니 주문은 같다. 그래도 이전 차수나 다른 단계에서 냈다면 지금 모으는 표에 바로 더할 수 없다.",
      mentions: ["늦게 온 표", "이전 차수", "다른 단계"],
    },
    {
      label: "중복",
      title: "같은 메시지를 여러 번 받았다",
      subtitle: "서명자 수 대조",
      diagram: trace([["A의 서명", "세 번 받음"], ["명단 대조", "A 한 사람"], ["반복 제거", "다시 오면 생략"], ["인정할 수", "한 표"]]),
      takeaway: "**A의 서명**을 세 번 받아도 명단 대조를 하면 한 사람만 남는다",
      narration: "A의 서명이 여러 경로에서 들어오면 명단 대조를 거쳐 한 번만 센다. 세 사람이 각자 동의한 경우와 구분해야 한다.",
      mentions: ["A의 서명", "명단 대조"],
    },
  ],
};

export const TIMEOUT: ShortExplainerSpec = {
  id: "bc84-stimeout",
  tag: "응답 대기",
  question: "D의 답이 꼭 필요할까?",
  scenes: [
    {
      label: "전원",
      title: "D가 아무 말도 하지 않는다",
      subtitle: "네 사람 전원의 동의가 필요하다면",
      diagram: trace([["응답한 쪽", "A·B·C"], ["침묵한 쪽", "D"], ["필요 수", "네 명 전원"], ["한 명 부족", "계속 기다림"]]),
      takeaway: "**응답한 쪽**은 세 명이다. 침묵한 쪽이 끝내 답하지 않으면 진행할 수 없다",
      narration: "응답한 쪽에서 세 명의 동의를 얻었다. 침묵한 쪽을 계속 기다려야 하는 규칙이라면 D가 답하지 않는 동안 결정을 내릴 수 없다.",
      mentions: ["응답한 쪽", "침묵한 쪽"],
    },
    {
      label: "세표",
      title: "세 명이 동의하면 진행할 수 있다면",
      subtitle: "통신이 회복된 경우",
      diagram: trace([["D의 표", "여전히 없음"], ["정직한 세 명", "A·B·C"], ["통신 재개", "서로 메시지 전달"], ["동의 가능", "세 표를 모을 기회"]]),
      takeaway: "**정직한 세 명**이 다시 통신하면 D의 표 없이도 필요한 수를 채울 수 있다",
      narration: "D의 표 없이도 정직한 세 명이 같은 후보에 동의할 수 있다. 통신이 회복되면 이렇게 표를 모을 기회가 생긴다.",
      mentions: ["정직한 세 명", "D의 표"],
    },
    {
      label: "시간",
      title: "대기 시간이 지나면 무엇을 바꿀까?",
      subtitle: "교체와 승인 판단 구분",
      diagram: trace([["기다림 종료", "대표 교체 검토"], ["먼저 모은 표", "X에 대한 근거"], ["새 후보 Y", "충돌 여부 확인"], ["새 결정", "증거에 따라 판단"]]),
      takeaway: "**기다림 종료**는 대표를 바꿀 계기다. 먼저 모은 표는 그대로 남는다",
      narration: "기다림 종료 뒤에도 먼저 모은 표를 지우면 안 된다. 새 후보 Y가 이전의 근거와 어긋나지 않는지 확인한 뒤에 판단해야 한다.",
      mentions: ["기다림 종료", "먼저 모은 표", "새 후보 Y"],
    },
  ],
};

export const NAMES: ShortExplainerSpec = {
  id: "bc84-snames",
  tag: "역할과 규칙",
  question: "세 표가 모인 뒤 무엇을 지킬까?",
  scenes: [
    {
      label: "장애",
      title: "네 복제본 중 하나가 모순된 말을 한다",
      subtitle: "비잔틴 장애",
      diagram: trace([["복제본", "A·B·C·D"], ["D의 행동", "X와 Y에 서명"], ["모순된 메시지", "같은 문맥"], ["장애 범위", "중단보다 넓음"]]),
      takeaway: "**D의 행동**처럼 모순된 메시지를 보내는 경우도 비잔틴 장애에 포함한다",
      narration: "네 복제본 중 D의 행동을 보자. 같은 조건에서 X와 Y에 모두 서명하면 모순된 메시지를 남기게 된다. 중단만 가정해서는 이런 일을 설명할 수 없다.",
      mentions: ["복제본", "D의 행동", "모순된 메시지"],
    },
    {
      label: "근거",
      title: "유효한 세 표를 한데 모은다",
      subtitle: "정족수와 인증서",
      diagram: trace([["개별 표", "A·B·D"], ["정족수 충족", "서로 다른 세 명"], ["인증서 구성", "같은 후보의 표"], ["잠금 갱신", "이전 약속 보존"]]),
      takeaway: "**정족수 충족**을 확인하고 인증서 구성에 쓴 표를 근거로 남긴다",
      narration: "세 명에게 받은 표를 보며 정족수 충족 여부를 확인한다. 인증서 구성에 쓴 표는 잠금을 갱신할 때 근거가 된다.",
      mentions: ["정족수 충족", "인증서 구성"],
    },
    {
      label: "전환",
      title: "대표가 바뀌어도 두 약속을 확인한다",
      subtitle: "안전성과 진행성",
      diagram: trace([["대표 변경", "잠금 근거 전달"], ["안전성 확인", "모순된 확정 금지"], ["조건 회복", "통신과 참여자"], ["진행성 확인", "결국 결정"]]),
      takeaway: "**안전성 확인**은 계속 필요하다. 진행성 확인에는 통신과 참여자 조건도 필요하다",
      narration: "안전성 확인을 위해 이전에 잠근 근거가 보존되는지 살핀다. 진행성 확인을 위해서는 정직한 참여자들이 다시 통신할 수 있을 때 결국 결정하는지도 봐야 한다.",
      mentions: ["안전성 확인", "진행성 확인"],
    },
  ],
};
