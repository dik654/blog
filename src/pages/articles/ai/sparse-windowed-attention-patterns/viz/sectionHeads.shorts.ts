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
  ["보통 token", "최근 창 w 안만"],
  ["전역 토큰", "g개, 전체와 봄"],
  ["한 층 지름길", "8층 걸릴 거리"],
  ["task 선택", "CLS·질문"],
  ["random key", "BigBird, r개"],
  ["비용 증가", "w=4096, g=2"],
], [
  [3, "지름길", "전역 토큰은 창을 8 layer 쌓아야 닿는 거리를 1 layer로 잇는다", "3절 · 한 층짜리 지름길", "**전역 토큰** g개만 전체 n개 위치와 서로 attend해 **한 층 지름길**이 된다", "보통 token은 여전히 최근 창 w개 안만 본다. 전역 토큰은 자신이 본 것을 한 layer 만에 sequence 전체로 퍼뜨리고, 전체로부터도 한 layer 만에 정보를 받는다."],
  [4, "고르기", "Longformer는 전역 토큰을 task에 맞춰 고른다", "3절 · [CLS]와 질문 token", "**task 선택**: 분류는 [CLS] 하나, 질문 답변은 질문의 모든 token이다", "multi-hop 질문 HotpotQA에는 질문 token에 문단 제목과 문장 시작 token까지 더한다. 언어모델링 실험은 전역 token 없이 window 폭을 layer마다 32에서 8192나 23040까지 키웠다."],
  [5, "random", "BigBird는 window·global·random 세 mask를 합친다", "3절 · 표현력의 근거", "**random key** r개를 더해 세 mask를 한 attention에 합친다", "이 조합은 은닉 차원이 조건을 만족하면 full attention과 같은 함수 근사력과 Turing completeness를 갖는다는 정리가 있다. 전역 token이 없는 window+random 조합은 star graph 도달 문제를 O(1) layer로 풀지 못한다."],
  [6, "비용", "w=4096에 g=2를 더해도 비용은 (w+g)/w≈1.0005다", "3절 · 선형이 유지되는 조건", "g가 상수로 남는 한 **비용 증가**는 사실상 없다", "n²d 항을 n(w+g)d로 낮춘 것이 핵심이고 g의 정확한 값은 부차적이다. g가 n에 비례해 커지면 선형성이 깨진다."],
]) };
