import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 where-loss-sits, 장면 3 how-much-care, 장면 4 which-rule, 장면 5 scope, 장면 6 boundary
// 장 그림(law-map-rights)의 2.3 칸 (66,99)에서 확대해 들어온다. 주인공은 '사고 한 건'이고 분홍 원이 다음 칸으로 옮겨 간다.
const zoom = { path: ["1권 규범과 권리", "사람 사이의 법", "사고 예방"], origin: { x: 66, y: 99 } } as const;

const all: readonly ShortNode[] = [
  { id: "case", x: C[0], y: R[0], label: "사고 한 건", role: "손해 1,000" },
  { id: "partner", x: C[1], y: R[1], label: "협상 상대", role: "미리 못 정함" },
  { id: "victim", x: C[0], y: R[1], label: "당한 쪽", role: "손해가 남음" },
  { id: "care", x: C[0], y: R[2], label: "기본 조치", role: "20+60=80" },
  { id: "rule", x: C[1], y: R[2], label: "과실 책임", role: "양쪽이 조심" },
  { id: "range", x: C[1], y: R[3], label: "손해 범위", role: "예견까지만" },
  { id: "crime", x: C[0], y: R[3], label: "범죄와 형벌", role: "국가가 벌함" },
];

/** 앞 장면 상자를 남기고 이번에 더한 상자만 강조한다. 선은 상자를 더한 순서대로 잇는다. */
function diagram(count: number, added: number) {
  const nodes = all.slice(0, count).map((node, i): ShortNode => (i >= count - added ? { ...node, tone: "accent" } : node));
  const edges = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: [{ from: last.from, to: last.to, kind: "request" as const }],
    highlight: nodes.slice(count - added).map((node) => node.id),
    zoom,
  };
}

const scenes: ShortScene[] = [
  {
    label: "사고",
    title: "뜻 없이 손해가 생긴다",
    subtitle: "도입 · 사고 한 건",
    diagram: diagram(2, 2),
    takeaway: "**사고 한 건**은 미리 값을 정할 상대가 없다.",
    narration: "아무도 남의 것을 가져갈 뜻이 없었는데 사고 한 건으로 손해가 생긴다. 길에서 마주칠 협상 상대를 미리 특정할 수도 없다.",
    mentions: ["사고 한 건", "협상 상대"],
  },
  {
    label: "난 자리",
    title: "그냥 두면 손해는 난 자리에",
    subtitle: "1절 · 옮길 이유",
    diagram: diagram(3, 1),
    takeaway: "법이 가만있으면 손해는 **당한 쪽**에 남는다.",
    narration: "법이 아무것도 하지 않으면 손해는 당한 쪽에 남는다. 옮기려면 상대가 더 싸게 막을 수 있었다거나 위험을 더 잘 나눠 질 수 있다는 이유가 있어야 한다.",
    mentions: ["당한 쪽"],
  },
  {
    label: "주의 수준",
    title: "어디까지 조심해야 할까?",
    subtitle: "2절 · 비용과 기대 손해 (가정)",
    diagram: diagram(4, 1),
    takeaway: "합이 가장 작은 곳은 **기본 조치**다.",
    narration: "사고 손해가 1,000이면 조치가 없을 때 합은 100이다. 기본 조치는 비용 20에 남은 기대 손해 60을 더해 80이고, 한 단계 더 올리면 85로 다시 커진다.",
    mentions: ["기본 조치", "1,000"],
  },
  {
    label: "책임 규칙",
    title: "누가 그 계산을 하게 될까?",
    subtitle: "3절 · 책임 규칙",
    diagram: diagram(5, 1),
    takeaway: "**과실 책임**은 두 쪽 모두를 움직인다.",
    narration: "계산은 손해를 지게 될 쪽이 한다. 과실 책임은 기준을 넘긴 때만 물려 양쪽을 움직이는데, 기준이 옳게 잡혔을 때에만 그렇다.",
    mentions: ["과실 책임"],
  },
  {
    label: "범위",
    title: "어디서 사슬을 끊을까?",
    subtitle: "4절 · 손해의 범위",
    diagram: diagram(6, 1),
    takeaway: "**손해 범위**는 위험의 종류와 예견으로 정한다.",
    narration: "사고에서 이어진 손해는 끝이 없을 수 있다. 빠뜨린 조치가 막으려던 종류의 위험인지, 예견할 수 있었는지를 보고 손해 범위를 끊는다.",
    mentions: ["손해 범위", "예견"],
  },
  {
    label: "남는 영역",
    title: "값으로 끝낼 수 없다면?",
    subtitle: "5절 · 다음 질문",
    diagram: diagram(7, 1),
    takeaway: "값을 치르는 것만으로 안 되면 **국가가 벌함**이 남는다.",
    narration: "값을 치르면 해도 된다고 둘 수 없는 일이 있고, 물릴 재산이나 상대가 없는 일도 있다. 그 자리는 다음 글 범죄와 형벌이 맡는다.",
    mentions: ["국가가 벌함", "범죄와 형벌"],
  },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-tort-head",
  tag: "사고와 책임",
  question: "사고 손해는 누가 질까?",
  scenes,
};
