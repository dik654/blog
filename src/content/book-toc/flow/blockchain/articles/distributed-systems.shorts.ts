// 장면 1 overview, 장면 2 flp, 장면 3 cap, 장면 4 bft-theory, 장면 5 consensus-class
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
    zoom: { path: ["1권 합의", "1부 거래 순서", "1장 복제"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc01",
  tag: "도착 시점",
  question: "값이 다르면 합의가 깨졌을까?",
  scenes: [
    {
      label: "출금",
      title: "출금 한 건이 세 컴퓨터에 다르게 보인다",
      subtitle: "두 거래 중 출금부터 추적",
      diagram: trace([["두 거래", "입금과 출금"], ["도착 시점", "서로 다른 순서"], ["출금 w-17", "잔액 10에서 3"], ["A와 B", "7을 기록"], ["C의 잔액", "아직 10"]]),
      takeaway: "**C의 잔액**이 10으로 남아 있어도 최종 결정이 엇갈렸다고 볼 수는 없다",
      narration: "두 거래가 도착하는 차례가 다를 수 있다. 출금 w-17 하나만 봐도 A와 B는 잔액을 7로 바꿨는데 C의 잔액은 아직 10이다. 200ms를 기다리면 무엇을 알 수 있을까?",
      mentions: ["두 거래", "출금 w-17", "C의 잔액"],
    },
    {
      label: "지연",
      title: "결정을 좁힐 사건이 아직 오지 않았다",
      subtitle: "FLP의 완전 비동기 가정",
      diagram: trace([["현재 구성 C0", "0과 1 모두 가능"], ["사건 e", "전달하면 1"], ["먼저 일어난 d", "e와 독립"], ["다음 구성 C1", "0과 1 모두 가능"], ["같은 선택 반복", "결정 없이 계속"]]),
      takeaway: "**사건 e**가 늦어지며 두 값이 모두 가능한 실행을 이어 갈 수 있다",
      narration: "메시지가 늦는 시간에 상한이 없다면 어떻게 될까? 현재 구성 C0에서 사건 e가 오기 전에 독립적인 사건 d가 일어나면 다음 구성 C1에서도 두 결정이 모두 가능할 수 있다.",
      mentions: ["현재 구성 C0", "사건 e", "다음 구성 C1"],
    },
    {
      label: "분할",
      title: "A가 쓰기를 마쳤는데 B가 0을 읽었다",
      subtitle: "CAP의 복제본 두 개",
      diagram: trace([["처음 값", "x = 0"], ["통신 단절", "A와 B 사이"], ["A의 쓰기", "x = 1 성공"], ["B의 읽기", "아직 0"], ["바로 0을 답함", "최신 값과 어긋남"]]),
      takeaway: "**A의 쓰기**가 끝난 뒤 B의 읽기에 0을 돌려주면 선형화 가능성을 잃는다",
      narration: "A의 쓰기가 끝난 다음에 B의 읽기가 시작됐다. B가 곧바로 0을 답하면 실제 시간의 선후 관계를 지킬 수 없다. 계속 기다리거나 오류를 답하면 가용성을 잃는다.",
      mentions: ["A의 쓰기", "B의 읽기"],
    },
    {
      label: "서명",
      title: "같은 제안자의 서명 두 개를 대조한다",
      subtitle: "같은 높이와 라운드",
      diagram: trace([["제안자 P", "보낸 사람은 같음"], ["A가 받은 X", "서명 유효"], ["B가 받은 Y", "서명 유효"], ["내용 대조", "X ≠ Y"], ["확인한 사실", "P의 모순"]]),
      takeaway: "**내용 대조**로 모순은 입증해도 어느 값을 결정할지는 별도 규칙으로 정한다",
      narration: "제안자 P가 보낸 두 값에 각각 유효한 서명이 있다. 내용 대조를 해 보면 값이 서로 다르다. 충돌하는 결정을 막으려면 표가 얼마나 겹치는지와 잠금 규칙을 살펴야 한다.",
      mentions: ["제안자 P", "내용 대조"],
    },
    {
      label: "회복",
      title: "300ms 뒤에 온 표는 언제 제때 도착할까?",
      subtitle: "통신이 안정된 뒤의 예",
      diagram: trace([["실제 지연", "300ms"], ["100ms 대기", "시간 만료"], ["200ms 대기", "다시 만료"], ["400ms 대기", "제안과 표 도착"], ["결정 조건", "표와 증거 확인"]]),
      takeaway: "**400ms 대기**로 제때 표를 받을 수 있어도 결정이 충돌하지 않게 하는 규칙은 따로 있다",
      narration: "통신이 안정된 뒤 실제 지연이 300ms라면 두 번은 시간이 모자란다. 400ms 대기 단계에는 제안과 표가 제때 도착할 수 있다. 라운드와 잠금, 증거에 관한 규칙은 그전부터 지켜야 한다.",
      mentions: ["실제 지연", "400ms 대기"],
    },
  ],
};
