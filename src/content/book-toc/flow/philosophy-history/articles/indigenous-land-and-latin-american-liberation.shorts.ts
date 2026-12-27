// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 장 그림(땅과 관찰)의 "땅의 권리" 칸(222,99)을 확대한다.
 * 주인공은 "주장 한 줄"(C0·R0)이고, 국가 지도와 계절 지도는 끝까지 남아 절마다 따지는 면이 바뀐다.
 * 60·20·20은 본문의 설명용 가정이다. 칸에 적은 주장은 검토 대상이지 결론이 아니다.
 */
const ZOOM = { path: ["3권 철학사", "땅과 관찰", "땅의 권리"], origin: { x: 222, y: 99 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } } as const;
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 칸 순서: 주장 → 국가 지도 → 계절 지도 → 왼쪽 → 왼쪽 아래. 뒤 두 칸은 절마다 새로 놓는다. */
function diagram(id: string, claim: string, state: string, season: string, first?: Cell, second?: Cell) {
  const nodes: ShortNode[] = [
    { id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" },
    { id: "state", x: C[1], y: R[0], label: "국가 지도", role: state },
    { id: "season", x: C[1], y: R[1], label: "계절 지도", role: season, tone: "store" },
  ];
  if (first) nodes.push({ id: `${id}-a`, x: C[0], y: R[1], label: first[0], role: first[1], tone: first[2] ?? "base" });
  if (second) nodes.push({ id: `${id}-b`, x: C[0], y: R[2], label: second[0], role: second[1], tone: second[2] ?? "base" });
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    pulses: [{ from: "claim", to: "state", kind: "request" as const }],
    highlight: nodes.length > 3 ? nodes.slice(3).map((node) => node.id) : ["state", "season"],
    zoom: ZOOM,
  };
}

const scenes: ShortScene[] = [
  {
    label: "빈 땅",
    title: "빈 땅이라는 말부터 따진다",
    subtitle: "(가정) 100헥타르",
    diagram: diagram("s1", "그 땅은 비었다", "미이용 100ha", "60·20·20"),
    takeaway: "**계절 지도**에는 이용의 기록이 있다",
    narration: "(가정) 국가 지도는 100헥타르를 미이용지라 하는데, 계절 지도에는 경작·채집 60, 물길·의례 20, 회복 20이 적혀 있다.",
    mentions: ["국가 지도", "계절 지도"],
  },
  {
    label: "네 층",
    title: "지도 밖의 층을 연다",
    subtitle: "지도·관계·권한·지식",
    diagram: diagram("s2", "선이 전부다", "무엇을 셌나", "땅·물·조상", ["권한", "누가 심사?"], ["지식", "어떤 증거?"]),
    takeaway: "**권한**과 **지식**도 물어야 한다",
    narration: "지도는 무엇을 이용으로 셌는지 묻게 하고, 계절 지도 쪽에는 땅·물·조상과의 관계가 걸린다. 권한과 지식의 층은 누가 심사하고 어떤 증거를 인정하는지 묻는다.",
    mentions: ["권한", "지식"],
  },
  {
    label: "합계",
    title: "합이 100이라고 권리까지?",
    subtitle: "(가정) 60+20+20",
    diagram: diagram("s3", "건물 없으면 빔", "어느 날 관찰", "합 100ha", ["권리 결론", "따로 확인", "warn"]),
    takeaway: "**권리 결론**은 숫자만으로 못 낸다",
    narration: "계절마다 다르게 쓰니 어느 날의 관찰로는 미이용을 판정할 수 없다. 그러나 합 100ha가 권리 결론까지 정하지는 않는다.",
    mentions: ["100ha", "권리 결론"],
  },
  {
    label: "긴 충돌",
    title: "지움은 지난 일일까",
    subtitle: "정복에서 해방 철학까지",
    diagram: diagram("s4", "옛일일 뿐", "토지대장", "법과 관계", ["정복의 말", "발견·무주지"], ["해방 철학", "1960~70년대"]),
    takeaway: "**정복의 말** 뒤에도 충돌은 이어졌다",
    narration: "정복의 말인 발견·무주지가 땅의 성격을 바꿨고, 독립 뒤에도 제도가 밀어낸 일이 많았다. 1960~70년대 해방 철학은 누가 보편을 말해 왔는지 비판했다.",
    mentions: ["정복의 말", "해방 철학"],
  },
  {
    label: "칭찬",
    title: "지혜라는 칭찬이면 될까",
    subtitle: "공동체마다 다르다",
    diagram: diagram("s5", "지혜면 충분", "지식만 채취", "공동체마다", ["통제 권한", "누가 말하나", "warn"]),
    takeaway: "**통제 권한**까지 함께 본다",
    narration: "지식만 채취하고 권리는 인정하지 않을 수 있다. 공동체마다 사정이 다르니 누가 정의하는지, 통제 권한이 누구에게 있는지 본다.",
    mentions: ["통제 권한"],
  },
  {
    label: "이름",
    title: "지우는 일에 이름을 붙인다",
    subtitle: "규범·지움·해방",
    diagram: diagram("s6", "지도는 중립", "식민적 지움", "땅의 규범", ["해방 철학", "요구에서 출발"]),
    takeaway: "**식민적 지움**과 **땅의 규범**은 다른 말이다",
    narration: "국가 지도 쪽에서는 식민적 지움을, 계절 지도 쪽에서는 땅의 규범을 묻는다. 해방 철학은 배제된 사람의 요구에서 출발한다.",
    mentions: ["식민적 지움", "땅의 규범", "해방 철학"],
  },
  {
    label: "절차",
    title: "겹친 지도로 결정 절차를 짠다",
    subtitle: "(가정) 개발 사례",
    diagram: diagram("s7", "회의면 동의", "개발 대안", "물·묘지·길", ["동의·거부권", "반대도 기록"], ["공사 뒤", "다시 측정"]),
    takeaway: "**동의·거부권**과 **공사 뒤**까지 간다",
    narration: "계절 지도에서 물길·묘지·채집 경로의 시기를 확인하고, 동의·거부권을 공개한다. 공사 뒤의 변화도 공동체 기준으로 다시 잰다.",
    mentions: ["동의·거부권", "공사 뒤"],
  },
  {
    label: "개관",
    title: "정복은 끝난 사건일까",
    subtitle: "Stanford 철학백과",
    diagram: diagram("s8", "정복은 끝났다", "계속 전유", "언어·법 부활", ["SEP 개관", "계속되는 구조"]),
    takeaway: "**SEP 개관**은 구조라는 분석을 소개한다",
    narration: "SEP 개관은 정착 식민주의를 토지와 삶을 계속 전유하는 구조로 보는 분석을 소개한다. 부흥 사상은 언어·법과 땅의 관계를 되살리려 한다.",
    mentions: ["SEP 개관"],
  },
  {
    label: "위치",
    title: "보편은 어디에서 말했나",
    subtitle: "해방 철학 안의 이견",
    diagram: diagram("s9", "보편은 하나", "말해 온 자리", "남반구 대화", ["내부 이견", "주체와 목표"]),
    takeaway: "**내부 이견**도 지우지 않는다",
    narration: "보편을 말해 온 자리를 묻는 이 운동은 남반구 대화를 말하기도 한다. 주체와 목표를 두고는 내부 이견이 크다.",
    mentions: ["남반구 대화", "내부 이견"],
  },
  {
    label: "경계",
    title: "한 이름이면 한 사상일까",
    subtitle: "국경보다 오랜 이름",
    diagram: diagram("s10", "이름 같으면 하나", "반례의 도구", "자기 이름", ["각자 근거", "권리·선택"]),
    takeaway: "**각자 근거**로 따로 확인한다",
    narration: "100헥타르 장부는 반례의 도구일 뿐이다. 공동체의 자기 이름과 영토는 국경보다 오래됐고, 권리와 선택은 각자 근거로 확인해야 한다.",
    mentions: ["자기 이름", "각자 근거"],
  },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-art-land",
  tag: "땅의 권리",
  question: "지도의 빈칸은 비었나?",
  scenes,
};
