import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 5부 17장 ‘효율과 생각’ 흐름. 부 층 17장 칸(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로는 "1권 이론 › 넓히기 › 효율과 생각"이다.
 * 장면 i ↔ 본문 절: 17.1 llm-efficiency-map, 17.2 thinking-tokens-and-effort, 17.3 cost-per-solved-task (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값(설명용 가정 포함)이다: 17.1은 같은 점수의 두 구성이 과제당 140,000GB 대 24,000GB, 17.2는 풀이 3,000토큰과 청구 0.078달러(생각 77퍼센트),
 * 17.3은 과제 하나 0.0475달러 대 0.026달러와 성공당 0.0528 대 0.0371달러. 글마다 예시 값이 다르고 주인공 ‘과제 하나’는 같은 분홍 원 점으로 이어진다.
 * 무대 틀: 상자 4개를 시계 방향 한 길로 처음부터 모두 놓는다(과제 하나 C0·R0 → 효율 지도 C1·R0 → 생각 토큰 C1·R1 → 과제당 비용 C0·R1).
 * 장면은 도입 1 + 글 3 = 4개이고, 켜진 칸만 accent이며 이전 칸은 흐리게 남고 이어진 선만 늘어난다.
 */
const ZOOM = { path: ["1권 이론", "넓히기", "효율과 생각"], origin: { x: 66, y: 173 } } as const;

const SLOTS = [
  { id: "task", label: "과제 하나", x: C[0], y: R[0] },
  { id: "map", label: "효율 지도", x: C[1], y: R[0] },
  { id: "think", label: "생각 토큰", x: C[1], y: R[1] },
  { id: "cost", label: "과제당 비용", x: C[0], y: R[1] },
] as const;

const ROLES = ["줄이는 곳 넷", "풀이도 청구", "성공한 과제당"];

/** index번째 칸을 켠다(0이면 도입). */
function scene(index: number, taskRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: taskRole, tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const EFFICIENCY_AND_THINKING_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-eff-thinking",
  tag: "17장 효율",
  question: "비용은 어디서 줄고 어디서 늘까?",
  scenes: [
    {
      label: "과제 하나",
      title: "과제 하나의 값은 단가표가 아니라 풀이까지 더해 센다",
      subtitle: "장의 흐름: 효율의 네 곳에서 성공당 비용까지",
      diagram: scene(0, "과제"),
      takeaway: "**과제 하나**의 값을 어디서 줄이고 어떻게 세는지 따라간다",
      narration: "앞 장까지 만든 모델에 과제를 맡기면 비용은 모델 크기와 서빙 방식에서만 나오지 않는다. 먼저 효율이 나오는 곳을 지도로 나누고, 모델이 답 앞에 적는 생각 토큰이 청구에 얼마나 들어가는지 본다. 마지막으로 값을 토큰이 아니라 풀린 과제 하나로 세어 작은 모델과 큰 모델을 비교한다.",
      mentions: ["과제 하나", "생각 토큰"],
    },
    {
      label: "효율 지도",
      title: "같은 점수, 과제당 읽기 140,000GB 대 24,000GB",
      subtitle: "17.1절 · 줄어드는 양을 나누고 이득이 나오는 곳 찾기",
      diagram: scene(1, "같은 점수", "과제당 5.8배"),
      takeaway: "**효율 지도**는 점수를 고정해야 비용을 비교한다고 알려 준다",
      narration: "설명용 값으로, 700억 밀집 모델은 토큰마다 140GB를 읽고 1,000토큰이면 과제당 140,000GB다. 총 1,200억에 활성 120억인 4비트 구성은 토큰당 6GB지만 생각까지 4,000토큰을 내서 과제당 24,000GB다. 점수가 같을 때만 5.8배라는 비교가 성립하고, 이득이 나오는 곳은 네 군데이며 서로 곱해지거나 상쇄된다.",
      mentions: ["효율 지도", "5.8배"],
    },
    {
      label: "생각 토큰",
      title: "숨은 풀이 3,000토큰이 0.078달러의 77퍼센트다",
      subtitle: "17.2절 · 답 앞에 적는 풀이의 길이와 청구",
      diagram: scene(2, "답 앞의 풀이", "생각 3,000토큰"),
      takeaway: "**생각 토큰**은 답과 같은 단가로 청구되고 맥락 창도 차지한다",
      narration: "수도를 묻는 질문은 생각이 0에서 6토큰이지만 가격 문제는 90에서 163토큰이다. 입력 2,000, 생각 3,000, 답 500토큰이면 0.008에 0.06과 0.01을 더해 0.078달러이고 생각이 77퍼센트를 차지한다. 노력 단계는 길이의 상한이 아니라 생각하려는 성향을 바꾸므로, 쉬운 질문이 90퍼센트라는 가정에서는 적응형으로 쓰면 하루 1,600달러가 217달러로 내려간다.",
      mentions: ["생각 토큰", "3,000"],
    },
    {
      label: "과제당 비용",
      title: "단가 12.5배 싼 모델이 과제당 0.026 대 0.0475달러",
      subtitle: "17.3절 · 토큰이 아니라 성공한 과제 하나로 세기",
      diagram: scene(3, "과제 한 건", "성공당 0.0371"),
      takeaway: "**과제당 비용**은 생각 길이와 성공률을 함께 곱해 센다",
      narration: "큰 모델은 생각 1,000토큰으로 과제당 0.0475달러이고, 작은 모델은 12,000토큰을 써도 0.026달러다. 풀지 못한 시도도 값을 내므로 성공률 0.9와 0.7로 나누면 성공당 0.0528 대 0.0371달러가 된다. 작은 모델은 생각이 22,750토큰을 넘으면 더 비싸지고 지금도 다섯 배 오래 기다리게 하므로, 평균이 아니라 꼬리까지 본 뒤에 고른다.",
      mentions: ["과제당 비용", "0.0371"],
    },
  ].map(withBranches("efficiency-and-thinking")),
};
