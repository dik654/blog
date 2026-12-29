// 장면 1 overview, 장면 2 case, 장면 3 state, 장면 4 vote, 장면 5 boost, 장면 6 weight, 장면 7 head, 장면 8 failure
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];

// 첫 상자는 장 흐름 그림에서 이어받은 "두 갈래 기록"이다. 모든 장면에서 같은 자리와 색을 지킨다.
function view(boxes: readonly Box[]): ShortDiagram {
  const all: Box[] = [["두 갈래 기록", "A353·B353", 0, 0], ...boxes];
  const nodes: ShortNode[] = all.map(([label, role, column, row], i) => ({
    id: "n" + i, label, role, x: C[column], y: R[row], tone: i === 0 ? "accent" : "base",
  }));
  const edges = all.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
  return {
    zoom: { path: ["4권 합의 노드", "2부 제안과 표", "4장 분기와 확정"], origin: { x: 222, y: 25 } },
    nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: ["n" + (all.length - 1)],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc131",
  tag: "분기 선택",
  question: "지금 어느 가지를 따를까?",
  scenes: [
    {
      label: "질문",
      title: "두 갈래 중 현재 선택은 하나다",
      subtitle: "두 갈래 기록 → 현재 선택",
      diagram: view([["현재 선택", "head 하나", 0, 1, 0]]),
      takeaway: "**두 갈래 기록**에서 head 하나를 고른다",
      narration: "두 block이 모두 검증을 통과해도 지금 따라갈 현재 선택은 하나다. Prysm이 그 하나를 고르는 계산을 따라간다.",
      mentions: ["두 갈래 기록", "현재 선택", "head"],
    },
    {
      label: "입력",
      title: "표만 세면 A 96, B 80이다",
      subtitle: "설명용 J320 아래",
      diagram: view([["A353", "지지 96", 1, 0, 0], ["B353", "지지 80", 1, 1, 0]]),
      takeaway: "표만 보면 **A353**이 무겁다",
      narration: "justified root J320 아래 A353은 96, B353은 80의 지지를 받는다고 둔 설명용 값이다.",
      mentions: ["A353", "B353"],
      // J320은 두 가지의 출발점 이름이라 글로만 부른다.
      textOnly: ["J320"],
    },
    {
      label: "상태",
      title: "표와 무게는 다른 곳에 있다",
      subtitle: "ForkChoice와 Store",
      diagram: view([["Vote", "현재·다음", 1, 0, 0], ["Store", "checkpoint", 1, 1, 0]]),
      takeaway: "**Vote**와 **Store**가 계산의 재료를 나눠 갖는다",
      narration: "validator마다 둔 표 한 쌍은 Vote에 있고, checkpoint와 boost, block node는 Store에 있다.",
      mentions: ["Vote", "Store", "checkpoint"],
    },
    {
      label: "표 이동",
      title: "새 표는 Head에서 한 번 옮긴다",
      subtitle: "current → next",
      diagram: view([["다음 표", "기록만", 1, 0, 0], ["직접 balance", "빼고 더함", 1, 1, 1]]),
      takeaway: "**직접 balance**는 Head가 시작될 때 움직인다",
      narration: "새 attestation은 다음 표에 적어 둘 뿐이다. Head가 시작되면 이전 root에서 빼고 새 root에 더한다.",
      mentions: ["다음 표", "직접 balance"],
    },
    {
      label: "boost",
      title: "제때 온 B353에 40을 잠시 더한다",
      subtitle: "100 × 40% = 40",
      diagram: view([["B353", "80 + 40", 1, 0, 0], ["임시 점수", "slot 353", 1, 1, 1]]),
      takeaway: "**임시 점수**로 B353이 120이 된다",
      narration: "B353이 현재 slot에 제때 처음 도착해 조건을 만족하면 임시 점수 40을 더한다.",
      mentions: ["B353", "임시 점수", "40"],
    },
    {
      label: "합산",
      title: "자식 무게를 위로 합친다",
      subtitle: "A 96 · B 120",
      diagram: view([["A 가지", "무게 96", 1, 0, 0], ["B 가지", "무게 120", 1, 1, 0]]),
      takeaway: "**B 가지**가 120으로 더 무겁다",
      narration: "leaf의 직접 지지를 위로 합치면 A 가지는 96, B 가지는 80+40인 120이다.",
      mentions: ["A 가지", "B 가지"],
    },
    {
      label: "head",
      title: "B353을 읽고, 다음 slot엔 A353이다",
      subtitle: "slot 353 → 354",
      diagram: view([["slot 353", "head B353", 1, 0, 0], ["현재 선택", "head A353", 1, 1, 1]]),
      takeaway: "slot 354의 **현재 선택**은 A353이다",
      narration: "slot 353에서는 B353이 head다. slot 354에서 40이 빠지면 현재 선택이 A353으로 바뀐다.",
      mentions: ["slot 353", "현재 선택", "A353"],
    },
    {
      label: "경계",
      title: "현재 선택은 확정이 아니다",
      subtitle: "선택과 finality",
      diagram: view([["현재 선택", "head A353", 1, 0, 0], ["확정 지점", "따로 판정", 1, 1, 0]]),
      takeaway: "**확정 지점**은 fork choice의 head와 따로 본다",
      narration: "head가 바뀌어도 finalized checkpoint가 옮겨 간 것은 아니다. 확정 지점은 다음 글에서 따로 본다.",
      mentions: ["확정 지점", "head"],
    },
    {
      label: "근거",
      title: "규칙과 계산법을 나눠 본다",
      subtitle: "spec beta.4 · Prysm v7.3.1",
      diagram: view([["spec beta.4", "선택 규칙", 1, 0, 0], ["Prysm v7.3.1", "계산 방법", 1, 1, 0]]),
      takeaway: "**spec beta.4**의 규칙을 **Prysm v7.3.1**이 계산한다.",
      narration: "spec beta.4에서 선택 규칙을, Prysm v7.3.1에서 계산 방법을 확인했다.",
      mentions: ["spec beta.4", "Prysm v7.3.1"],
    },
    {
      label: "확인",
      title: "현재 선택은 확정일까?",
      subtitle: "head와 finality",
      diagram: view([["현재 선택", "head A353", 1, 0, 0], ["확인 질문", "확정인가?", 1, 1, 1]]),
      takeaway: "**현재 선택**은 확정이 아니다.",
      narration: "확인 질문은 현재 선택이 바뀌는 이유와 확정의 차이를 묻는다.",
      mentions: ["현재 선택", "확인 질문"],
    },
  ],
};
