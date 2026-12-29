// 장면 1 overview, 장면 2 case, 장면 3 dispatch-order, 장면 4 finality, 장면 5 accounting, 장면 6 membership, 장면 7 rotation, 장면 8 failure-boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

/** 장 그림의 참여 내역·에폭 경계·갱신한 잔액은 자리를 지키고, 가운데 두 칸만 절마다 바뀐다. */
function stage(record: string, edge: string, balance: string, middle?: readonly [Cell, Cell]): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "record", x: C[0], y: R[0], label: "참여 내역", role: record, tone: "base" },
    { id: "edge", x: C[1], y: R[0], label: "에폭 경계", role: edge, tone: "accent" },
    { id: "balance", x: C[1], y: R[3], label: "갱신한 잔액", role: balance, tone: "store" },
  ];
  if (middle) {
    nodes.push(
      { id: "a-" + middle[0][0], x: C[1], y: R[1], label: middle[0][0], role: middle[0][1], tone: "base" },
      { id: "b-" + middle[1][0], x: C[1], y: R[2], label: middle[1][0], role: middle[1][1], tone: "base" },
    );
  }
  const chain = middle ? ["record", "edge", nodes[3].id, nodes[4].id, "balance"] : ["record", "edge", "balance"];
  const edges = chain.slice(1).map((to, i) => ({ from: chain[i], to }));
  return {
    zoom: { path: ["4권 합의 노드", "1부 시간과 상태", "2장 시간 처리"], origin: { x: 222, y: 99 } },
    nodes,
    edges,
    highlight: [middle ? nodes[4].id : "edge"],
    pulses: edges.map((e, i) => ({ ...e, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc128",
  tag: "에폭 경계",
  question: "참여 내역은 언제 정산할까?",
  scenes: [
    {
      label: "경계",
      title: "쌓인 기록을 한 번에 정리하다",
      subtitle: "slot 352로 넘어가기 직전에 지난 에폭을 정산한다.",
      diagram: stage("쌓인 기록", "351→352", "다음 에폭"),
      takeaway: "**에폭 경계**에서 참여 내역을 읽어 다음 상태를 만든다.",
      narration: "블록 32개를 다시 실행하지 않고 쌓인 참여 내역을 읽어 갱신한 잔액을 만든다.",
      mentions: ["참여 내역", "갱신한 잔액"],
    },
    {
      label: "입력",
      title: "검증자 셋의 몫을 세다",
      subtitle: "설명용으로 검증자마다 32를 맡겼다고 가정한다.",
      diagram: stage("V0·V1·V2", "slot 351", "다음 에폭", [["활성 잔액", "96"], ["참여 잔액", "64"]]),
      takeaway: "**활성 잔액** 96 가운데 **참여 잔액**은 64다.",
      narration: "활성 잔액은 96이고 제때 목표에 표를 낸 참여 잔액은 64다.",
      mentions: ["활성 잔액", "참여 잔액", "96", "64"],
    },
    {
      label: "순서",
      title: "판본에 맞는 처리 순서를 고르다",
      subtitle: "Fulu는 Electra 순서를 먼저 실행한다.",
      diagram: stage("같은 상태", "판본 확인", "다음 에폭", [["Electra 순서", "먼저 실행"], ["제안자 목록", "뒤에 추가"]]),
      takeaway: "**Electra 순서** 뒤에 **제안자 목록**을 갱신한다.",
      narration: "상태의 판본이 Fulu이면 Electra 순서를 실행한 다음 제안자 목록을 채운다.",
      mentions: ["Electra 순서", "제안자 목록"],
    },
    {
      label: "확정",
      title: "참여가 3분의 2에 닿는지 보다",
      subtitle: "나눗셈 없이 양쪽에 정수를 곱해 비교한다.",
      diagram: stage("목표 표 64", "2/3 비교", "다음 에폭", [["참여의 3배", "192"], ["전체의 2배", "192"]]),
      takeaway: "**참여의 3배**와 **전체의 2배**가 같아 조건을 통과한다.",
      narration: "참여의 3배와 전체의 2배가 모두 192다. 확정하려면 이전 기록도 함께 맞아야 한다.",
      mentions: ["참여의 3배", "전체의 2배", "192"],
    },
    {
      label: "보상",
      title: "같은 집계로 보상을 계산하다",
      subtitle: "기본 보상 100은 설명용 가정값이다.",
      diagram: stage("같은 집계", "보상 계산", "보상−패널티", [["기본 보상", "100"], ["출처 표 보상", "14"]]),
      takeaway: "**기본 보상** 100에서 **출처 표 보상** 14가 나온다.",
      narration: "기본 보상에 표의 비중과 참여율을 곱하고 정수로 나누면 출처 표 보상은 14다.",
      mentions: ["기본 보상", "출처 표 보상", "14"],
    },
    {
      label: "대기열",
      title: "한도 안의 예치만 반영하다",
      subtitle: "예치 40과 32가 차례로 기다린다고 가정한다.",
      diagram: stage("예치 40·32", "처리 한도", "40 반영", [["처리 한도", "64"], ["남은 예치", "32 대기"]]),
      takeaway: "**처리 한도** 64에서 40을 쓰면 32는 다음 에폭에 남는다.",
      narration: "처리 한도가 24만 남아 남은 예치 32는 대기열에 그대로 둔다.",
      mentions: ["처리 한도", "남은 예치", "32"],
    },
    {
      label: "회전",
      title: "기록을 한 칸 옮기다",
      subtitle: "보상과 패널티를 계산한 뒤에 옮긴다.",
      diagram: stage("회전 전", "마무리", "다음 에폭", [["이전 칸", "현재 기록"], ["새 현재 칸", "0으로 시작"]]),
      takeaway: "현재 기록은 **이전 칸**으로 가고 **새 현재 칸**은 0이 된다.",
      narration: "이전 칸에 현재 기록을 옮기고 새 현재 칸을 0으로 채운다.",
      mentions: ["이전 칸", "새 현재 칸"],
    },
    {
      label: "실패",
      title: "중간에 오류가 나면 쓰지 않는다",
      subtitle: "앞 단계가 바꾼 값은 자동으로 되돌아가지 않는다.",
      diagram: stage("일부 반영", "처리 중단", "공개 안 함", [["중간 오류", "오류 반환"], ["작업 상태", "완성 아님"]]),
      takeaway: "**중간 오류**가 난 **작업 상태**는 완성 결과로 쓰지 않는다.",
      narration: "중간 오류가 나면 작업 상태를 저장하거나 공개하지 않는다.",
      mentions: ["중간 오류", "작업 상태"],
    },
    {
      label: "근거",
      title: "규칙과 구현을 나눠 본다",
      subtitle: "spec beta.4 · Prysm v7.3.1",
      diagram: stage("참여 96", "순서 근거", "64·96 예제", [["spec beta.4", "호출 순서"], ["Prysm v7.3.1", "fork 분기"]]),
      takeaway: "**spec beta.4**가 순서를, **Prysm v7.3.1**이 분기를 보여 준다.",
      narration: "spec beta.4에서 순서를, Prysm v7.3.1에서 fork 분기를 확인했다.",
      mentions: ["spec beta.4", "Prysm v7.3.1"],
    },
    {
      label: "확인",
      title: "2/3이면 바로 확정일까?",
      subtitle: "justify bit · 확정 판정",
      diagram: stage("64 / 96", "2/3 비교", "대기 32", [["justify bit", "표시만"], ["확정 판정", "간격도 필요"]]),
      takeaway: "**justify bit**만으로는 **확정 판정**이 끝나지 않는다.",
      narration: "justify bit를 만든 뒤 확정 판정은 간격까지 본다.",
      mentions: ["justify bit", "확정 판정"],
    },
  ],
};
