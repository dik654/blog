import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸의 ‘주장 한 줄’에서 분홍 원이 다음 칸으로 움직인다.
 * 하루 시간표는 본문의 설명용 가정이다. 3·6·7절 머리는 DayLedgerViz·BadFaithViz·ChangeRouteViz가 맡는다.
 */
type Tone = ShortNode["tone"];
type Scene = ShortExplainerSpec["scenes"][number];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 상자를 ㄹ자 순서로 잇는다. 분홍 원은 마지막 선 위를 움직인다. */
const D = (nodes: ShortNode[]): Scene["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to] };
};

/* 1. 고를 수 있는 2시간 */
const O = CLAIM("그만두면 된다");
const DAY = N("day", "남은 시간", "2시간", 1, 0, "store");
const COST = N("cost", "그만둘 비용", "소득·주거", 1, 1, "warn");
const ASK = N("ask", "가능성", "어떻게 맡나?", 0, 1);
export const PH_EXI_OVERVIEW: ShortExplainerSpec = {
  id: "ph-exi-over",
  tag: "1절 남은 2시간",
  question: "마음대로 고를까?",
  scenes: [
    { label: "남은 몫", title: "고를 수 있는 것은 2시간이다", subtitle: "하루 24시간 (가정)",
      diagram: D([O, DAY, N("use", "고를 일", "공부·휴식", 1, 1)]),
      takeaway: "**남은 시간**은 2시간이다",
      narration: "수면·노동·돌봄·통근을 빼면 공부할지 쉴지 고를 수 있는 남은 시간은 2시간이다.",
      mentions: ["남은 시간", "2시간"] },
    { label: "비용", title: "당장 그만두면 따라오는 것", subtitle: "선택에 붙는 비용",
      diagram: D([O, DAY, COST]),
      takeaway: "**그만둘 비용**에는 돌봄도 있다",
      narration: "직장을 오늘 당장 그만두는 선택에는 소득·주거·돌봄의 비용이 붙는다. 이것이 그만둘 비용이다.",
      mentions: ["그만둘 비용"] },
    { label: "물음", title: "실존주의가 묻는 것", subtitle: "상황 속의 개인",
      diagram: D([O, DAY, COST, ASK]),
      takeaway: "상황 속에서 **가능성**을 어떻게 떠맡는가",
      narration: "실존주의의 여러 저자는 답이 서로 달라도 구체적인 상황 속 개인이 자신의 가능성을 어떻게 떠맡는지를 함께 다뤘다.",
      mentions: ["가능성"] },
  ],
};

/* 2. 네 가지를 나눈다 */
const B = CLAIM("다 정해졌다");
const COND = N("cond", "주어진 조건", "몸·과거·계급", 1, 0, "store");
const POSS = N("poss", "가능성", "해석과 계획", 1, 1);
const PICK = N("pick", "선택", "힘을 싣는 곳", 0, 1);
const OTHER = N("other", "타인의 자유", "넓히거나 줄임", 0, 2);
export const PH_EXI_BOX: ShortExplainerSpec = {
  id: "ph-exi-box",
  tag: "2절 네 가지",
  question: "어디까지 정해졌나?",
  scenes: [
    { label: "조건", title: "지금 범위를 제한하는 것", subtitle: "이미 놓인 것",
      diagram: D([B, COND, N("range", "지금 범위", "선택을 제한", 1, 1)]),
      takeaway: "**주어진 조건**은 선택의 범위를 제한한다",
      narration: "몸, 과거의 선택, 계급·성별·인종화, 가족 관계와 역사적 상황 같은 주어진 조건이 지금 선택의 범위를 제한한다.",
      mentions: ["주어진 조건"] },
    { label: "선택", title: "조건이 전부 대신하지는 않는다", subtitle: "해석하고 고른다",
      diagram: D([B, COND, POSS, PICK]),
      takeaway: "사람은 **가능성**을 두고 **선택**한다",
      narration: "조건이 앞으로 할 일을 전부 대신 정하지는 않는다. 사람은 조건을 해석해 가능성을 보고 어디에 힘을 실을지 선택한다.",
      mentions: ["가능성", "선택"] },
    { label: "타인", title: "내 행동은 남의 범위에 닿는다", subtitle: "보부아르의 물음",
      diagram: D([B, COND, POSS, PICK, OTHER]),
      takeaway: "**타인의 자유**도 함께 묻는다",
      narration: "나의 행동은 타인의 선택 범위를 넓히거나 줄일 수 있어서 타인의 자유가 가능할 조건도 묻게 된다.",
      mentions: ["타인의 자유"] },
  ],
};

/* 4. 겹치는 시간축 */
const P = CLAIM("한 가지 이론");
const C19 = N("c19", "키르케고르", "불안·신앙", 1, 0);
const NIE = N("nie", "니체", "가치의 계보", 1, 1);
const HEI = N("hei", "하이데거", "시간·죽음", 0, 1);
const SAR = N("sar", "사르트르", "시선·나쁜 믿음", 0, 2);
const BEA = N("bea", "보부아르", "여성의 조건", 1, 2);
const NEAR = N("near", "카뮈·파농", "인접한 분석", 1, 3, "muted");
export const PH_EXI_PICTURE: ShortExplainerSpec = {
  id: "ph-exi-pic",
  tag: "4절 여러 갈래",
  question: "한 줄로 묶일까?",
  scenes: [
    { label: "19세기", title: "선택과 불안, 물려받은 가치", subtitle: "키르케고르와 니체",
      diagram: D([P, C19, NIE]),
      takeaway: "**키르케고르**와 **니체**의 물음은 다르다",
      narration: "키르케고르는 선택과 불안, 신앙을 다뤘고 니체는 가치의 계보와 자기 형성을 물었다.",
      mentions: ["키르케고르", "니체"] },
    { label: "20세기", title: "존재의 분석과 전쟁의 시대", subtitle: "하이데거와 사르트르",
      diagram: D([P, C19, NIE, HEI, SAR]),
      takeaway: "**사르트르**는 전쟁과 점령의 시대에 썼다",
      narration: "하이데거는 세계 속 존재의 시간성과 죽음을 분석했고, 사르트르는 전쟁과 점령의 시대에 자유와 시선을 논했다.",
      mentions: ["하이데거", "사르트르"] },
    { label: "구분", title: "가깝다고 같은 이론은 아니다", subtitle: "후대의 분류",
      diagram: D([P, C19, NIE, HEI, SAR, BEA, NEAR]),
      takeaway: "**카뮈·파농**을 같은 이론으로 합치지 않는다",
      narration: "보부아르는 자유를 여성의 조건과 이었다. 카뮈·파농의 분석은 인접해도 같은 이론의 사례가 아니다.",
      mentions: ["보부아르", "카뮈·파농"] },
  ],
};

/* 5. 양쪽의 실패 */
const Q = CLAIM("태도 문제다");
const TWO = N("two", "남은 2시간", "선택의 문제", 1, 0);
const FIX = N("fix", "묶인 22시간", "계약·돌봄", 1, 1, "store");
const BLAME = N("blame", "개인 탓", "불평등 가림", 0, 1, "warn");
const NONE = N("none", "불가능 단정", "연대를 지움", 0, 2, "warn");
export const PH_EXI_NEED: ShortExplainerSpec = {
  id: "ph-exi-need",
  tag: "5절 양쪽 실패",
  question: "태도만 고치면 될까?",
  scenes: [
    { label: "두 몫", title: "고르는 몫과 묶인 몫", subtitle: "같은 장부",
      diagram: D([Q, TWO, FIX]),
      takeaway: "**묶인 22시간**도 함께 적는다",
      narration: "남은 2시간을 어떻게 쓸지는 선택의 문제다. 묶인 22시간에는 노동계약·돌봄 부담·주거 위치가 있다.",
      mentions: ["남은 2시간", "묶인 22시간"] },
    { label: "탓", title: "구조까지 태도로 돌리면", subtitle: "한쪽 실패",
      diagram: D([Q, TWO, FIX, BLAME]),
      takeaway: "**개인 탓**은 불평등을 가린다",
      narration: "묶인 조건까지 개인 탓으로 돌리면 자유를 말하는 철학이 불평등을 가리는 도구가 된다.",
      mentions: ["개인 탓"] },
    { label: "단정", title: "아무 응답도 못 한다고 하면", subtitle: "다른 쪽 실패",
      diagram: D([Q, TWO, FIX, BLAME, NONE]),
      takeaway: "**불가능 단정**은 남은 선택을 지운다",
      narration: "어려운 조건을 이유로 불가능하다고 단정하면 실제로 남은 선택과 연대의 가능성이 지워진다.",
      mentions: ["불가능 단정"] },
  ],
};

/* 8. 학술 개관 */
const S = CLAIM("의지면 된다");
const SEP = N("sep", "SEP 개관", "실존주의 항목", 1, 0);
const FAC = N("fac", "사실성", "몸·욕구·맥락", 1, 1, "store");
const TRA = N("tra", "초월", "다르게 해석", 0, 1);
const LIM = N("lim", "자유의 폭", "자원·권력", 0, 2, "warn");
export const PH_EXI_SOURCE: ShortExplainerSpec = {
  id: "ph-exi-src",
  tag: "8절 학술 개관",
  question: "원문은 뭐라 하나?",
  scenes: [
    { label: "사실성", title: "몸·욕구와 사회·역사적 맥락", subtitle: "Stanford 철학백과",
      diagram: D([S, SEP, FAC]),
      takeaway: "**사실성**에는 역사적 맥락도 들어간다",
      narration: "SEP 개관은 사실성에 몸과 욕구, 사회·역사적 맥락이 포함된다고 설명한다.",
      mentions: ["SEP 개관", "사실성"] },
    { label: "초월", title: "제한받으면서도 다르게 읽는다", subtitle: "조건을 넘어서는 움직임",
      diagram: D([S, SEP, FAC, TRA]),
      takeaway: "**초월**은 앞으로 어떻게 다룰지 정한다",
      narration: "사람은 조건에 제한받으면서도 질문하고 다르게 해석하며 앞으로 어떻게 다룰지 정할 수 있다. 이것이 초월이다.",
      mentions: ["초월"] },
    { label: "한계", title: "의지가 다 이긴다는 말은 아니다", subtitle: "자유의 실제 넓이",
      diagram: D([S, SEP, FAC, TRA, LIM]),
      takeaway: "**자유의 폭**은 자원·권력·관계에 달렸다",
      narration: "어떤 제약도 의지로 이긴다는 주장이 아니다. 자유의 폭은 자원·권력·관계에 따라 다르다.",
      mentions: ["자유의 폭"] },
  ],
};

/* 9. 보부아르 */
const M = CLAIM("나만 자유면 돼");
const SELF = N("self", "자기와 타자", "서로의 목적", 1, 0);
const THING = N("thing", "물건처럼", "남을 고정", 1, 1, "warn");
const PRICE = N("price", "선택 비용", "폭력·의존", 0, 1, "warn");
const ACT = N("act", "공동 행동", "억압을 바꿈", 0, 2, "accent");
export const PH_EXI_COMPARISON: ShortExplainerSpec = {
  id: "ph-exi-comp",
  tag: "9절 타인의 자유",
  question: "혼자 자유로울까?",
  scenes: [
    { label: "관계", title: "돕기도 하고 고정하기도 한다", subtitle: "보부아르 강의 자료",
      diagram: D([M, SELF, THING]),
      takeaway: "**자기와 타자**의 관계가 문제다",
      narration: "자기와 타자는 서로의 목적을 돕기도 하지만 누군가를 고정된 물건처럼 만들기도 한다.",
      mentions: ["자기와 타자", "물건처럼"] },
    { label: "낭만화", title: "억압이 선택을 더 참되게 하진 않는다", subtitle: "실제로 높아지는 비용",
      diagram: D([M, SELF, THING, PRICE]),
      takeaway: "폭력과 의존은 **선택 비용**을 높인다",
      narration: "억압받는 사람이 언제나 더 진정한 선택을 한다는 낭만화는 피한다. 폭력과 경제적 의존이 선택 비용을 높인다.",
      mentions: ["선택 비용"] },
    { label: "행동", title: "태도 요구에서 조건 바꾸기로", subtitle: "윤리의 범위",
      diagram: D([M, SELF, THING, PRICE, ACT]),
      takeaway: "윤리는 **공동 행동**까지 포함한다",
      narration: "윤리는 피해자에게 태도를 고치라고 요구하기보다 억압 조건을 바꾸는 공동 행동까지 포함한다.",
      mentions: ["공동 행동"] },
  ],
};

/* 10. 섞지 않을 것 */
const L = CLAIM("선택이 곧 나");
const WORD = N("word", "불안·부조리", "뜻이 다름", 1, 0);
const WORK = N("work", "작품 인물", "논증과 구분", 1, 1);
const AUTH = N("auth", "저자 차이", "종교·정치", 0, 1);
const BAN = N("ban", "성공 책임론", "쓰지 않음", 0, 2, "warn");
const HIST = N("hist", "역사 조건", "노동·식민 등", 1, 2, "store");
export const PH_EXI_LIMITS: ShortExplainerSpec = {
  id: "ph-exi-limit",
  tag: "10절 섞지 않기",
  question: "구호로 써도 될까?",
  scenes: [
    { label: "말", title: "비슷해 보이는 말을 가른다", subtitle: "유명한 낱말들",
      diagram: D([L, WORD, WORK]),
      takeaway: "**작품 인물**의 말은 논증과 다를 수 있다",
      narration: "불안·부조리 같은 말은 뜻이 서로 같지 않고, 작품 인물과 철학자의 논증도 구분한다.",
      mentions: ["불안·부조리", "작품 인물"] },
    { label: "저자", title: "저자 사이의 차이를 남긴다", subtitle: "존재론까지",
      diagram: D([L, WORD, WORK, AUTH]),
      takeaway: "**저자 차이**를 지우지 않는다",
      narration: "저자 차이는 종교·정치·존재론에 걸쳐 있고 그 차이를 남겨 두어야 한다.",
      mentions: ["저자 차이"] },
    { label: "책임", title: "성공과 실패의 구호가 아니다", subtitle: "현실의 물음",
      diagram: D([L, WORD, WORK, AUTH, BAN, HIST]),
      takeaway: "**역사 조건**과 함께 책임을 읽는다",
      narration: "‘선택이 곧 나’를 성공 책임론으로 쓰지 않는다. 역사 조건인 노동·장애·식민주의·젠더·인종화를 함께 읽는다.",
      mentions: ["성공 책임론", "역사 조건"] },
  ],
};
