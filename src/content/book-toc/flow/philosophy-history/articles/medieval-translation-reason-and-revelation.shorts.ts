// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/medieval-translation-reason-and-revelation.
 * 장 그림 ph-translation의 "번역과 논증" 칸(C1·R0, 중심 222,25)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이고
 * 둘째 줄이 지금 따질 주장이다. 네 기록·이동 3번은 본문의 설명용 가정이다.
 */
const ZOOM = {
  path: ["3권 철학사", "번역과 실천", "번역과 논증"],
  origin: { x: 222, y: 25 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 주장 한 줄(왼쪽 위)에서 두 상자로 읽는다. link는 두 상자 사이에 관계가 있는지를 정한다. */
function diagram(claim: string, a: Box, b: Box, link: "fork" | "chain") {
  return {
    nodes: [
      { id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
      { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: a[2] ?? "base" },
      { id: "b", label: b[0], role: b[1], x: C[0], y: R[2], tone: b[2] ?? "accent" },
    ] satisfies ShortNode[],
    edges: link === "chain" ? [{ from: "claim", to: "a" }, { from: "a", to: "b" }] : [{ from: "claim", to: "a" }, { from: "claim", to: "b" }],
    pulses: [{ from: "claim", to: "a", kind: "request" as const }],
    highlight: ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-medi-art",
  tag: "번역과 논증",
  question: "옮긴 주장은 그대로일까?",
  scenes: [
    {
      label: "네 책",
      title: "한 질문이 네 책상에 놓인다",
      subtitle: "1절 · (가정) 도서관",
      diagram: { ...diagram("세계에 시작?", ["책 네 권", "네 언어"], ["새 독자", "새 논쟁 상대"], "chain"), zoom: ZOOM },
      takeaway: "**책 네 권**의 질문은 옮길 때마다 **새 독자**를 만난다",
      narration: "(가정) 주장 한 줄 ‘세계에 시작?’이 책 네 권에 네 언어로 남아 있다. 옮길 때마다 새 독자와 새 논쟁 상대를 만난다.",
      mentions: ["주장 한 줄", "세계에 시작?", "책 네 권", "새 독자"],
    },
    {
      label: "네 층",
      title: "낱말을 고르고 증명을 따진다",
      subtitle: "2절 · 원문·번역·권위·논증",
      diagram: diagram("낱말 하나", ["번역·주석", "낱말·전제"], ["권위와 증명", "따로 본다"], "chain"),
      takeaway: "**번역·주석**이 바꾼 것과 **권위와 증명**을 나눠 본다",
      narration: "원문·번역·권위·논증의 네 층을 연다. 번역·주석에서 낱말·전제가 채워지고, 권위와 증명은 따로 본다.",
      mentions: ["번역·주석", "낱말·전제", "권위와 증명"],
    },
    {
      label: "네 기록",
      title: "이동은 적어도 3번이다",
      subtitle: "3절 · (가정) 네 기록",
      diagram: diagram("문장 1개", ["기록 4개", "이동 3번 이상"], ["덧붙은 것", "주석·새 반론"], "chain"),
      takeaway: "**기록 4개**마다 **덧붙은 것**을 따로 적는다",
      narration: "(가정) 문장 1개가 아랍어를 거쳐 히브리어와 라틴어로 갈라지면 기록 4개, 이동 3번 이상이다. 기록마다 덧붙은 것, 곧 주석·새 반론을 적는다.",
      mentions: ["문장 1개", "기록 4개", "이동 3번 이상", "덧붙은 것"],
    },
    {
      label: "그물",
      title: "라틴어에서 되돌아가기도 한다",
      subtitle: "4절 · 한 줄이 아닌 그물",
      diagram: diagram("옮겨진 저작", ["아랍어에서", "히브리어·라틴어"], ["라틴어에서", "그리스·히브리"], "fork"),
      takeaway: "**아랍어에서**도 **라틴어에서**도 길이 뻗는다",
      narration: "옮겨진 저작은 아랍어에서 히브리어·라틴어로 갔고, 라틴어에서 그리스·히브리로 되돌아간 경우도 있다. 한 줄이 아니라 그물에 가깝다.",
      mentions: ["옮겨진 저작", "아랍어에서", "라틴어에서"],
    },
    {
      label: "분류",
      title: "두 진영으로는 부족하다",
      subtitle: "5절 · 이성과 계시",
      diagram: diagram("신에 대한 말", ["증명·가능", "갈라서 본다"], ["언어의 한계", "말이 막힘"], "fork"),
      takeaway: "**증명·가능**과 **언어의 한계**를 가른다",
      narration: "신에 대한 말을 이성 대 계시의 두 편으로 보지 않는다. 증명·가능을 갈라서 보고, 언어의 한계가 드러나는 말도 따로 둔다.",
      mentions: ["신에 대한 말", "증명·가능", "언어의 한계"],
    },
    {
      label: "세 도구",
      title: "이름 붙인 세 도구",
      subtitle: "6절 · 주석망·문답·부정 신학",
      diagram: diagram("세계에 시작?", ["주석망·문답", "이동과 토론"], ["부정 신학", "말의 범위"], "fork"),
      takeaway: "**주석망·문답**과 **부정 신학**이 하는 일은 다르다",
      narration: "세계에 시작? 같은 주장 한 줄에 주석망·문답은 이동과 토론을, 부정 신학은 말의 범위를 다룬다.",
      mentions: ["세계에 시작?", "주석망·문답", "부정 신학", "이동과 토론", "말의 범위"],
    },
    {
      label: "토론",
      title: "논거에 반론이 붙는다",
      subtitle: "7절 · 질문에서 경계까지",
      diagram: diagram("세계에 시작", ["첫 원인 필요", "논거"], ["영원한 운동", "원인에 의존", "warn"], "chain"),
      takeaway: "**첫 원인 필요**에 **영원한 운동**이라는 반론이 붙는다",
      narration: "세계에 시작이라는 주장에 첫 원인 필요라는 논거를 세우면, 영원한 운동도 원인에 의존할 수 있다는 반론이 따라온다.",
      mentions: ["세계에 시작", "첫 원인 필요", "영원한 운동"],
    },
    {
      label: "개관",
      title: "네 갈래를 함께 읽는다",
      subtitle: "8절 · Stanford 철학백과",
      diagram: diagram("‘암흑기’ 서사", ["네 큰 갈래", "양방향 번역"], ["시대 이름", "지역마다 다름", "warn"], "fork"),
      takeaway: "**네 큰 갈래**를 보되 **시대 이름**은 조심한다",
      narration: "‘암흑기’ 서사를 개관에 대조하면 네 큰 갈래와 양방향 번역이 보인다. 다만 ‘중세’라는 시대 이름은 지역마다 다름을 따로 본다.",
      mentions: ["‘암흑기’ 서사", "네 큰 갈래", "시대 이름", "양방향 번역"],
    },
    {
      label: "한 저자",
      title: "마이모니데스의 답도 한 줄이 아니다",
      subtitle: "9절 · 율법과 철학",
      diagram: diagram("율법과 철학", ["안내서", "근거 부족 지적"], ["해석 갈림", "문자·비의"], "chain"),
      takeaway: "**안내서**를 읽은 뒤에도 **해석 갈림**이 남았다",
      narration: "율법과 철학을 다룬 안내서는 천문학·형이상학 일부의 근거 부족 지적도 담았고, 번역 뒤 문자·비의를 두고 해석 갈림이 생겼다.",
      mentions: ["율법과 철학", "안내서", "해석 갈림", "문자·비의"],
    },
    {
      label: "경계",
      title: "남은 문헌이 전부는 아니다",
      subtitle: "10절 · 빠진 목소리",
      diagram: diagram("세 종교의 조화?", ["남은 문헌", "남성 엘리트"], ["빠진 목소리", "구전·여성", "warn"], "fork"),
      takeaway: "**남은 문헌** 뒤의 **빠진 목소리**까지 본다",
      narration: "세 종교의 조화? 하고 묻기 전에, 남은 문헌은 남성 엘리트 것이 많고 구전·여성 등 빠진 목소리가 있음을 둔다.",
      mentions: ["세 종교의 조화?", "남은 문헌", "남성 엘리트", "빠진 목소리"],
    },
  ],
};
