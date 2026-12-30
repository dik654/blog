import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 1개: #sparse-global(전역 token 절). 나머지 절(problem·window·hybrid·boundary)은 절 안 기존 Viz를 h2 바로 아래로 올렸다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다. 장면 하나가 앞 장면에 상자 1개를 더한다(첫 장면만 3개).
 * 값은 모두 본문에 있는 것이다: window를 8 layer 쌓아야 닿는 거리를 전역 token은 1 layer로 이음, [CLS]와 질문 token, 언어모델링 window 32~8192(또는 23040),
 * BigBird의 window·global·random 세 mask, w=4096에 g=2일 때 (w+g)/w≈1.0005.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const SPARSE_GLOBAL_HEAD_SHORT: ShortExplainerSpec = { id: "swa-head-global", ...head("전역 토큰", "창이 못 닿는 먼 거리를 어떻게 이을까?", [
  ["일반 위치", "창과 전역 토큰"],
  ["전역 토큰", "지정한 위치"],
  ["직접 연결", "한 층에 읽음"],
  ["task 선택", "CLS·질문"],
  ["random key", "BigBird, r개"],
  ["비용 증가", "w=4096, g=2"],
], [
  [3, "지름길", "창 밖의 전역 토큰도 한 층에서 직접 읽을 수 있다", "3절 · 인과 마스크와 양방향 마스크를 구분한다", "**전역 토큰**과의 직접 연결이 어느 방향으로 열리는지 확인한다", "앞의 인과 마스크에서 뒤쪽 위치는 0번을 한 층에서 읽을 수 있다. 0번에서 뒤쪽 위치를 읽을 수는 없다. 양방향 마스크에서는 일반 위치와 전역 토큰 사이를 서로 열 수 있다. 이때도 전역 토큰이 한 층에서 모은 정보를 다른 위치에서 읽으려면 다음 층을 거쳐야 한다."],
  [4, "고르기", "Longformer는 전역 토큰을 task에 맞춰 고른다", "3절 · [CLS]와 질문 token", "**task 선택**: 분류는 [CLS] 하나, 질문 답변은 질문의 모든 token이다", "multi-hop 질문 HotpotQA에는 질문 token에 문단 제목과 문장 시작 token까지 더한다. 언어모델링 실험은 전역 token 없이 window 폭을 layer마다 32에서 8192나 23040까지 키웠다."],
  [5, "random", "BigBird는 window·global·random 세 mask를 합친다", "3절 · 표현력의 근거", "**random key** r개를 더해 세 mask를 한 attention에 합친다", "이 조합은 은닉 차원이 조건을 만족하면 full attention과 같은 함수 근사력과 Turing completeness를 갖는다는 정리가 있다. 전역 token이 없는 window+random 조합은 star graph 도달 문제를 O(1) layer로 풀지 못한다."],
  [6, "비용", "일반 위치에서 키를 4,096개 대신 4,098개 읽으면 약 1.0005배다", "3절 · 전역 위치 두 개가 창 밖에 있는 경우", "일반 위치의 **비용 증가**는 창의 폭에 비해 추가한 키가 얼마나 많은지에 달렸다", "일반 위치 하나가 폭 w인 창에 더해 전역 토큰 g개를 읽는다고 하자. 두 집합이 겹치지 않을 때 비용 증가를 (w+g)/w로 비교하면 w=4,096, g=2에서 약 1.0005다. 전체를 읽는 전역 위치의 계산은 따로 든다. w와 g가 일정하면 길이 n에 따라 선형으로 늘지만 g가 n에 비례하면 그렇지 않다."],
]) };
