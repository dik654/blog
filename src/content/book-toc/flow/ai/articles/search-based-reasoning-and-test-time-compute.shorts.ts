// 장면 1 problem, 장면 2 best-of-n, 장면 3 tree-search, 장면 4 self-correction, 장면 5 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/search-based-reasoning-and-test-time-compute(3권 1부 4장). 장 층의 "더 생각하기" 칸을 확대한 그림이다.
 * 주인공 "수식 문제"(4·7·8·8로 24 만들기)는 왼쪽 위에 그대로 있고, 도입의 생성 8번과 3절의 후보 55개 평가를 구분한다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "더 생각하기"], origin: { x: 222, y: 25 } } as const;

const SLOT = {
  req: { label: "수식 문제", x: C[0], y: R[0] },
  budget: { label: "생성 예산", x: C[0], y: R[1] },
  ver: { label: "verifier", x: C[1], y: R[0] },
  best: { label: "Best-of-N", x: C[1], y: R[1] },
  tree: { label: "Tree search", x: C[1], y: R[2] },
  rev: { label: "답 고치기", x: C[0], y: R[2] },
  pick: { label: "고른 답", x: C[0], y: R[3] },
} as const;
type Id = keyof typeof SLOT;
const EDGES: ReadonlyArray<{ from: Id; to: Id; dashed?: boolean }> = [
  { from: "req", to: "budget" },
  { from: "budget", to: "best" },
  { from: "ver", to: "best" },
  { from: "budget", to: "tree", dashed: true },
  { from: "budget", to: "rev" },
  { from: "rev", to: "pick" },
];

/** roles의 순서대로 상자를 그리고, 양 끝이 모두 있는 선만 잇는다. hi는 이번 장면에서 바뀐 상자다. */
function diagram(roles: Partial<Record<Id, string>>, hi: readonly Id[], from: Id, to: Id) {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => ({ id, ...SLOT[id], role: roles[id], tone: hi.includes(id) ? "accent" : "base" }));
  return {
    nodes,
    edges: EDGES.filter((e) => ids.includes(e.from) && ids.includes(e.to)),
    pulses: [{ from, to, kind: from === "req" || from === "budget" ? ("request" as const) : ("payload" as const) }],
    zoom: ZOOM,
    highlight: hi,
  };
}

const START = { req: "24 만들기", budget: "생성 8번" };
const BEST = { ...START, ver: "점수를 매김", best: "8개 뒤 선택" };
const TREE = { ...BEST, tree: "중간에 가지치기" };
const REV = { ...TREE, rev: "외부 신호 필요" };
const END = { ...REV, pick: "신호만큼 믿음" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-search-ttc",
  tag: "더 생각하기",
  question: "생성 8번을 어디에?",
  scenes: [
    {
      label: "예산",
      title: "4·7·8·8로 24를 만들 기회가 8번이다",
      subtitle: "1절 · 후보를 어디서 평가하나",
      diagram: diagram(START, ["req", "budget"], "req", "budget"),
      takeaway: "**수식 문제** 하나에 쓸 **생성 예산**은 8번이다",
      narration: "4·7·8·8로 24를 만드는 수식 문제를 푼다. 생성 예산 8번을 어디에 쓰느냐에 따라 방법이 갈린다.",
      mentions: ["수식 문제", "생성 예산"],
    },
    {
      label: "병렬",
      title: "8개를 따로 만들고 점수로 고른다",
      subtitle: "2절 · Best-of-N",
      diagram: diagram(BEST, ["ver", "best"], "ver", "best"),
      takeaway: "**Best-of-N**은 **verifier**가 틀리면 덜 건진다",
      narration: "Best-of-N은 후보를 서로 따로 만든 뒤 verifier 점수가 가장 높은 하나를 고른다. p=0.3일 때 후보 8개에 정답이 있을 확률은 약 0.942다. 이때 정답을 고를 확률 q가 0.9라면 최종 정답률은 약 0.848이다.",
      mentions: ["Best-of-N", "verifier"],
    },
    {
      label: "가지치기",
      title: "중간식을 평가해 남은 생성을 몰아준다",
      subtitle: "3절 · 다른 예산으로 계산한 b=5, k=5, d=3",
      diagram: diagram({ req: "24 만들기", budget: "폭 5·깊이 3", tree: "5+25+25=55" }, ["tree"], "budget", "tree"),
      takeaway: "이 **Tree search** 예에서는 후보 55개를 평가한다",
      narration: "Tree search는 중간식마다 가지를 친다. 앞의 생성 8번과 별개로 b=5, k=5, d=3인 예에서는 깊이별로 5개, 25개, 25개를 더해 후보 55개를 평가한다.",
      mentions: ["Tree search"],
    },
    {
      label: "고치기",
      title: "신호 없이 고치면 오히려 떨어질 수 있다",
      subtitle: "4절 · GPT-4 GSM8K 95.5→89.0%",
      diagram: diagram(REV, ["rev"], "budget", "rev"),
      takeaway: "**답 고치기**는 바깥 신호가 있어야 안정적이다",
      narration: "답 고치기를 외부 신호 없이 하면 GPT-4의 GSM8K는 두 라운드 뒤 95.5%에서 89.0%로 떨어졌다. 검사나 환경 관측이 있어야 안정적이다.",
      mentions: ["답 고치기"],
    },
    {
      label: "기준",
      title: "verifier가 무엇을 보는지가 가른다",
      subtitle: "5절 · 세 방법의 경계",
      diagram: diagram(END, ["pick"], "rev", "pick"),
      takeaway: "**고른 답**은 평가를 믿는 만큼만 믿는다",
      narration: "최종 답만 볼 수 있으면 Best-of-N, 중간도 보면 Tree search가 자연스럽다. 어느 쪽이든 고른 답은 verifier의 신뢰도에 갇힌다.",
      mentions: ["고른 답", "Best-of-N", "Tree search", "verifier"],
    },
  ],
};
