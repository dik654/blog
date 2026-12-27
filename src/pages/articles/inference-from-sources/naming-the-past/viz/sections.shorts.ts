import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 작은 흐름 그림 네 개. 숫자와 이름은 본문에 있는 것만 쓴다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

// overview 절
const STONE = (tone: Tone = "base") => N("stone", "돌기둥", "함무라비 비문", 0, 0, tone);
const SELF = (tone: Tone = "base") => N("self", "올바름의 판결들", "글의 자기 이름", 0, 2, tone);
const OURS = (tone: Tone = "base") => N("ours", "법전", "우리가 부름", 1, 0, tone);
const ASK = (tone: Tone = "accent") => N("ask", "차이 묻기", "더함과 가림", 1, 2, tone);

export const NAMING_OPEN_SHORT: ShortExplainerSpec = {
  id: "hi-np-open",
  tag: "두 이름",
  question: "돌은 뭐라고 불렸나?",
  scenes: [
    {
      label: "자기 이름",
      title: "글은 끝에서 자기를 한 번 부른다",
      subtitle: "돌의 말",
      diagram: { nodes: [STONE(), SELF("accent")], edges: [{ from: "stone", to: "self" }], highlight: ["self"] },
      takeaway: "돌의 말은 **올바름의 판결들**이다",
      narration: "돌기둥의 글은 조항이 끝나는 자리에서 자기를 올바름의 판결들이라 부른다.",
      mentions: ["돌기둥", "올바름의 판결들"],
    },
    {
      label: "우리 이름",
      title: "우리는 같은 돌을 법전이라 부른다",
      subtitle: "뒤의 말",
      diagram: { nodes: [STONE(), SELF(), OURS("accent")], edges: [{ from: "stone", to: "self" }, { from: "stone", to: "ours" }], highlight: ["ours"] },
      takeaway: "**법전**은 돌이 자기에게 쓴 말이 아니다",
      narration: "그런데 오늘 우리는 그 돌기둥을 함무라비 법전이라고 부른다.",
      mentions: ["돌기둥", "법전"],
    },
    {
      label: "질문",
      title: "이름의 차이는 무엇을 더하고 가릴까",
      subtitle: "이 글의 물음",
      diagram: {
        nodes: [STONE(), SELF(), OURS(), ASK()],
        edges: [{ from: "stone", to: "self" }, { from: "stone", to: "ours" }, { from: "ours", to: "ask" }, { from: "self", to: "ask" }],
        pulses: [{ from: "self", to: "ask", kind: "request" }],
        highlight: ["ask"],
      },
      takeaway: "두 이름의 **차이 묻기**가 읽기의 출발점이다",
      narration: "자기 이름과 법전이 다를 때, 차이 묻기는 읽기에 무엇이 더해지고 무엇이 가려지는지를 따진다.",
      mentions: ["법전", "차이 묻기"],
    },
  ],
};

// imposed-structure 절
const CLAUSE = (tone: Tone = "base") => N("clause", "조항 문장", "돌에 새김", 0, 0, tone);
const JUMP = (tone: Tone = "base") => N("jump", "65조→100조", "35개 조항 추정", 0, 2, tone);
const CHAPTER = (tone: Tone = "base") => N("chapter", "열두 장쯤", "학교에서 나눔", 1, 0, tone);
const NUM = (tone: Tone = "base") => N("num", "1~282조", "근대 판의 번호", 1, 2, tone);
const LOOK = (tone: Tone = "warn") => N("look", "완전해 보임", "증거는 아님", 1, 3, tone);

export const NAMING_NUMBER_SHORT: ShortExplainerSpec = {
  id: "hi-np-number",
  tag: "장과 번호",
  question: "번호는 누가 붙였나?",
  scenes: [
    {
      label: "추정",
      title: "65조 다음이 100조인 까닭",
      subtitle: "편집자 주",
      diagram: { nodes: [CLAUSE(), JUMP("accent")], edges: [{ from: "clause", to: "jump" }], highlight: ["jump"] },
      takeaway: "**65조→100조**는 사라진 분량의 추정에서 나왔다",
      narration: "돌에 새긴 것은 조항 문장이다. 65조→100조로 건너뛴 것은 편집자가 사라진 분량을 35개 조항으로 추정해서다.",
      mentions: ["조항 문장", "65조→100조", "35개 조항"],
    },
    {
      label: "장",
      title: "장 구분은 학교에서 붙었다",
      subtitle: "머리말의 설명",
      diagram: { nodes: [CLAUSE(), JUMP(), CHAPTER("accent")], edges: [{ from: "clause", to: "jump" }, { from: "clause", to: "chapter" }], highlight: ["chapter"] },
      takeaway: "**열두 장쯤**의 구분은 훗날의 것이다",
      narration: "존스의 머리말에 따르면 열두 장쯤의 구분은 훗날 학교에서 공부할 때 붙었고, 이 번역본은 그 구분도 따르지 않는다.",
      mentions: ["열두 장쯤", "학교"],
    },
    {
      label: "번호",
      title: "282조까지의 번호는 뒤에 왔다",
      subtitle: "복원의 산물",
      diagram: {
        nodes: [CLAUSE(), JUMP(), CHAPTER(), NUM("accent")],
        edges: [{ from: "clause", to: "jump" }, { from: "clause", to: "chapter" }, { from: "jump", to: "num" }],
        highlight: ["num"],
      },
      takeaway: "**1~282조**는 복원을 거쳐 매긴 번호다",
      narration: "추정에 따라 번호가 정해졌으니 1~282조라는 번호 체계 전체가 복원 과정의 산물이다.",
      mentions: ["1~282조"],
    },
    {
      label: "착시",
      title: "번호는 자료처럼 보인다",
      subtitle: "조심할 인상",
      diagram: {
        nodes: [CLAUSE(), JUMP(), CHAPTER(), NUM(), LOOK()],
        edges: [{ from: "clause", to: "jump" }, { from: "clause", to: "chapter" }, { from: "jump", to: "num" }, { from: "num", to: "look" }],
        highlight: ["look"],
      },
      takeaway: "**완전해 보임**은 증거가 아니다",
      narration: "1~282조가 매겨져 있으면 282개짜리 한 덩어리처럼 완전해 보이지만, 그 인상은 증거가 아니다.",
      mentions: ["1~282조", "완전해 보"],
    },
  ],
};

// translated-words 절
const AKK = (tone: Tone = "base") => N("akk", "아카드어", "돌의 원문", 0, 0, tone);
const ENG = (tone: Tone = "base") => N("eng", "영역자의 선택", "gentleman 등", 0, 2, tone);
const KOR = (tone: Tone = "base") => N("kor", "한국어 낱말", "신사·종", 1, 2, tone);
const NOTE = (tone: Tone = "store") => N("note", "번역 적기", "어느 판인가", 1, 0, tone);

export const NAMING_TRANS_SHORT: ShortExplainerSpec = {
  id: "hi-np-trans",
  tag: "번역어",
  question: "낱말은 어디서 왔나?",
  scenes: [
    {
      label: "영어",
      title: "영역자가 낱말을 골랐다",
      subtitle: "첫 번째 옮김",
      diagram: { nodes: [AKK(), ENG("accent")], edges: [{ from: "akk", to: "eng" }], pulses: [{ from: "akk", to: "eng", kind: "payload" }], highlight: ["eng"] },
      takeaway: "신분 이름은 **영역자의 선택**을 거쳤다",
      narration: "아카드어 원문의 신분은 영역자의 선택을 거쳐 gentleman, poor man, servant가 됐다.",
      mentions: ["아카드어", "영역자의 선택", "gentleman"],
    },
    {
      label: "한국어",
      title: "이 글이 한 번 더 옮겼다",
      subtitle: "두 번째 옮김",
      diagram: { nodes: [AKK(), ENG(), KOR("accent")], edges: [{ from: "akk", to: "eng" }, { from: "eng", to: "kor" }], pulses: [{ from: "eng", to: "kor", kind: "payload" }], highlight: ["kor"] },
      takeaway: "**한국어 낱말**은 두 번 옮겨진 말이다",
      narration: "그 말을 이 글이 다시 신사, 가난한 사람, 종이라는 한국어 낱말로 옮겼다.",
      mentions: ["한국어 낱말", "신사", "종"],
    },
    {
      label: "기록",
      title: "어느 번역을 거쳤는지 적는다",
      subtitle: "할 수 있는 일",
      diagram: {
        nodes: [AKK(), ENG(), KOR(), NOTE()],
        edges: [{ from: "akk", to: "eng" }, { from: "eng", to: "kor" }, { from: "kor", to: "note" }],
        highlight: ["note"],
      },
      takeaway: "**번역 적기**가 있어야 갈린 자리를 찾는다",
      narration: "번역을 피할 수는 없으니 번역 적기를 남긴다. 그래야 다른 번역을 읽은 사람과 어디서 갈렸는지 찾을 수 있다.",
      mentions: ["번역 적기"],
    },
  ],
};

// handoff 절
const NINE = () => N("nine", "아홉 편", "아는 방법", 0, 3, "muted");
const WRITER = (tone: Tone = "base") => N("writer", "적은 사람", "첫 분류", 1, 0, tone);
const FIGURE = (tone: Tone = "base") => N("figure", "적힌 숫자", "둘째 분류", 1, 1, tone);
const LEFT = (tone: Tone = "base") => N("left", "남은 것과 우리", "셋째 분류", 1, 2, tone);
const CLAIM = (tone: Tone = "accent") => N("claim", "주장의 출처", "어느 자리인가", 1, 3, tone);

export const NAMING_CLOSE_SHORT: ShortExplainerSpec = {
  id: "hi-np-close",
  tag: "세 분류",
  question: "아홉 편은 뭘 물었나?",
  scenes: [
    {
      label: "첫째",
      title: "누가 적었는지를 물었다",
      subtitle: "첫 분류",
      diagram: { nodes: [WRITER("accent"), NINE()], highlight: ["writer"] },
      takeaway: "첫 물음은 **적은 사람**이다",
      narration: "아홉 편 가운데 연설은 저자가 판단해 다시 썼고 사건은 교차 확인을 거쳤으며, 첫 분류는 적은 사람을 물었다.",
      mentions: ["적은 사람"],
    },
    {
      label: "둘째",
      title: "숫자가 어떻게 생겼는지를 물었다",
      subtitle: "둘째 분류",
      diagram: { nodes: [WRITER(), FIGURE("accent"), NINE()], highlight: ["figure"] },
      takeaway: "둘째 물음은 **적힌 숫자**다",
      narration: "170만, 528만 3220, 법전의 금액을 놓고 둘째 분류는 적힌 숫자를 물었다.",
      mentions: ["적힌 숫자"],
    },
    {
      label: "셋째",
      title: "남은 것과 읽는 우리를 물었다",
      subtitle: "셋째 분류",
      diagram: { nodes: [WRITER(), FIGURE(), LEFT("accent"), NINE()], highlight: ["left"] },
      takeaway: "셋째 물음은 **남은 것과 우리**다",
      narration: "폐허, 지운 자리, 붙인 이름을 놓고 셋째 분류는 남은 것과 우리를 물었다.",
      mentions: ["남은 것과 우리"],
    },
    {
      label: "모임",
      title: "세 물음은 주장의 출처로 모인다",
      subtitle: "한 자리",
      diagram: {
        nodes: [WRITER(), FIGURE(), LEFT(), CLAIM(), NINE()],
        edges: [{ from: "left", to: "claim" }],
        pulses: [{ from: "left", to: "claim", kind: "request" }],
        highlight: ["claim"],
      },
      takeaway: "**주장의 출처**를 적지 못하면 사료에서 나온 것이 아니다",
      narration: "어떤 주장을 하기 전에 주장의 출처, 곧 떠받치는 문장이 어느 사료의 어느 자리인지를 적을 수 있어야 한다.",
      mentions: ["주장의 출처"],
    },
  ],
};
