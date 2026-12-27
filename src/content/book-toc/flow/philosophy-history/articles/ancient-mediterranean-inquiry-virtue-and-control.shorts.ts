// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 장 그림(고대의 판단)의 "훈련과 승리" 칸(222,25)을 확대한다.
 * 주인공은 "주장 한 줄"(C0·R0)이고, 절마다 그 절이 따지는 주장을 선수 사례에 대입해 적는다.
 * 선수의 10시간은 본문의 설명용 가정이다. 칸에 적은 주장은 검토 대상이지 결론이 아니다.
 */
const ZOOM = { path: ["3권 철학사", "고대의 판단", "훈련과 승리"], origin: { x: 222, y: 25 } } as const;
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 칸 순서: 주장(C0·R0) → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래. 새 칸은 장면마다 두 개까지다. */
function diagram(claim: string, first: Cell, second: Cell, extra?: Cell) {
  const slots = [[C[1], R[0]], [C[1], R[1]], [C[0], R[1]]] as const;
  const cells = [first, second, ...(extra ? [extra] : [])];
  const nodes: ShortNode[] = [
    { id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" },
    ...cells.map(([label, role, tone], i) => ({ id: `n${i}`, x: slots[i][0], y: slots[i][1], label, role, tone: tone ?? ("base" as const) })),
  ];
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    pulses: [{ from: "claim", to: "n0", kind: "request" as const }],
    highlight: nodes.slice(-1).map((node) => node.id),
    zoom: ZOOM,
  };
}

const scenes: ShortScene[] = [
  {
    label: "물음",
    title: "이길지까지 내가 정할 수 있을까",
    subtitle: "(가정) 쓸 수 있는 10시간",
    diagram: diagram("다 정할 수 있다", ["고르는 일", "연습·회복", "store"], ["못 정하는 일", "날씨·승리", "warn"]),
    takeaway: "**고르는 일**과 **못 정하는 일**이 갈린다",
    narration: "(가정) 선수는 연습과 회복을 고를 수 있지만 날씨와 승리는 마음대로 정하지 못한다.",
    mentions: ["고르는 일", "못 정하는 일", "승리"],
  },
  {
    label: "네 갈래",
    title: "같은 삶을 네 거리에서 본다",
    subtitle: "질문·성품·공동체·통제",
    diagram: diagram("앞 답은 버린다", ["질문과 성품", "반례·반복"], ["공동체·통제", "법·내 몫"]),
    takeaway: "네 갈래는 **폐기 순서**라기보다 보는 도구다",
    narration: "질문과 성품, 공동체·통제의 네 갈래는 앞 생각을 차례로 버린 폐기 순서라기보다 같은 삶을 다른 거리에서 보는 도구다.",
    mentions: ["질문과 성품", "공동체·통제"],
    textOnly: ["폐기 순서"],
  },
  {
    label: "장부",
    title: "한 일과 바라는 결과를 따로 적는다",
    subtitle: "(가정) 6·2·2시간",
    diagram: diagram("연습하면 이긴다", ["계획 10시간", "6·2·2", "store"], ["승리 100%", "보장 불가", "warn"]),
    takeaway: "**10시간**을 채워도 **승리**는 보장되지 않는다",
    narration: "(가정) 연습과 수면·식사, 회복을 합친 10시간은 행동으로 확인할 수 있다. 승리를 100%로 만들 수는 없다.",
    mentions: ["10시간", "승리"],
  },
  {
    label: "무대",
    title: "질문이 놓인 무대가 바뀐다",
    subtitle: "아테네에서 로마 제국까지",
    diagram: diagram("시대가 답을 정함", ["아테네", "법정과 공론"], ["왕국과 제국", "삶의 훈련"]),
    takeaway: "**아테네** 뒤로 무대가 넓어졌다",
    narration: "문답은 아테네에서, 스토아와 에피쿠로스의 삶 훈련은 왕국과 제국의 시대에 자랐다. 시대만으로 내용이 정해졌다고는 못 한다.",
    mentions: ["아테네", "왕국과 제국"],
  },
  {
    label: "증언",
    title: "같은 이름 뒤에 다른 논증이 있다",
    subtitle: "증언과 덕",
    diagram: diagram("덕은 다 같은 말", ["증언", "서로 다르다"], ["두 학파의 덕", "관계가 다름"]),
    takeaway: "**증언**과 **두 학파의 덕**을 가려 읽는다",
    narration: "소크라테스는 서로 다른 증언을 거쳐 읽는다. 아리스토텔레스와 스토아, 두 학파의 덕은 행복·외부 재화와 맺는 관계가 다르다.",
    mentions: ["증언", "두 학파의 덕"],
  },
  {
    label: "도구",
    title: "세 도구는 맡는 일이 다르다",
    subtitle: "문답·습관·통제 구분",
    diagram: diagram("결과엔 무관심", ["문답 검사", "반례 찾기"], ["덕의 습관", "반복·판단"], ["통제 구분", "책임과 한계"]),
    takeaway: "**통제 구분**은 책임과 한계를 함께 본다",
    narration: "문답 검사는 반례를 찾고 덕의 습관은 판단을 기른다. 통제 구분은 결과에 무관심하라는 말이라기보다 책임과 한계를 함께 보라는 뜻에 가깝다.",
    mentions: ["문답 검사", "덕의 습관", "통제 구분"],
  },
  {
    label: "경기 뒤",
    title: "졌다고 바로 인격을 매기지 않는다",
    subtitle: "(가정) 다음 훈련",
    diagram: diagram("패배는 인격 탓", ["고칠 선택", "준비 과정", "store"], ["못 바꾼 조건", "따로 둔다", "muted"]),
    takeaway: "**고칠 선택**을 찾아 다음 판단을 바꾼다",
    narration: "(가정) 경기 뒤에는 고칠 선택과 못 바꾼 조건을 나누고 다음 훈련의 판단을 고친다.",
    mentions: ["고칠 선택", "못 바꾼 조건"],
  },
  {
    label: "강의",
    title: "한 강의의 목록을 어디까지 믿을까",
    subtitle: "MIT 24.01 (2016년 봄)",
    diagram: diagram("목록이 곧 정전", ["긴 읽기 목록", "플라톤~"], ["빠진 목소리", "여성·노예", "warn"]),
    takeaway: "**긴 읽기 목록**에도 **빠진 목소리**가 있다",
    narration: "긴 읽기 목록은 플라톤에서 뒤부아·보부아르까지 간다. 고대 구간의 읽기는 여성·노예·비시민을 거의 담지 않으니 빠진 목소리를 따로 봐야 한다.",
    mentions: ["긴 읽기 목록", "빠진 목소리"],
  },
  {
    label: "이견",
    title: "같은 계획도 이유에 따라 달리 본다",
    subtitle: "Stanford 철학백과의 개관",
    diagram: diagram("평가는 하나다", ["번영·평정", "무엇이 중심?"], ["즐거움·고통", "다른 기준"]),
    takeaway: "**번영·평정**과 **즐거움·고통**, 중심이 다르다",
    narration: "번영·평정 쪽이냐 즐거움·고통 쪽이냐, 곧 성품과 공동체의 번영, 평정과 통제, 즐거움과 고통 가운데 무엇을 중심에 두느냐에 따라 같은 10시간 계획을 평가하는 이유가 달라진다.",
    mentions: ["번영·평정", "즐거움·고통"],
  },
  {
    label: "경계",
    title: "여기서 본 것은 지중해 안쪽이다",
    subtitle: "남은 문헌과 다른 지역",
    diagram: diagram("그리스가 시작", ["남은 문헌", "일부 계층", "muted"], ["다른 지역", "동시의 논쟁"]),
    takeaway: "**다른 지역**에도 독자적인 논쟁이 있었다",
    narration: "남은 문헌은 특정 계층의 저술이 후대 편집을 거친 것이다. 같은 시기 다른 지역에도 독자적인 지식 전통이 있었다.",
    mentions: ["남은 문헌", "다른 지역"],
  },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-art-ancient",
  tag: "훈련과 승리",
  question: "좋은 삶은 누가 판단하나?",
  scenes,
};
