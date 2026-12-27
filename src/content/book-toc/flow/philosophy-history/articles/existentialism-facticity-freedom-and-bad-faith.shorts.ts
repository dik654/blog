// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 5장 "자유와 해석"의 둘째 글(장 흐름의 "선택과 제약" 칸, 222·99).
 * 주인공은 첫 칸의 ‘주장 한 줄’이고 분홍 원이 절 순서대로 움직인다. 하루 시간표는 본문의 가정 사례다.
 */
const ZOOM = { path: ["3권 철학사", "자유와 해석", "선택과 제약"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role = "바꿀 틈 있다") => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 상자를 ㄹ자 순서로 잇는다. 분홍 원은 마지막 선 위를 움직인다. */
const D = (nodes: ShortNode[]): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to], zoom: ZOOM };
};

const DAY = (tone: Tone = "store") => N("day", "하루 24시간", "남은 2시간", 1, 0, tone);
const COND = N("cond", "주어진 조건", "몸·과거·위치", 1, 1);
const POSS = N("poss", "가능성", "다음 관계", 0, 1);
const FACT = N("fact", "사실성", "놓인 조건", 1, 1, "store");
const TRANS = N("trans", "초월", "해석과 계획", 0, 1);
const BAD = (tone: Tone = "warn") => N("bad", "나쁜 믿음", "한쪽만 봄", 0, 2, tone);
const NAMED = [CLAIM(), DAY(), FACT, TRANS];
const SEP = (tone: Tone = "base") => N("sep", "SEP 개관", "긴장을 설명", 1, 2, tone);
const BEA = (tone: Tone = "base") => N("bea", "보부아르", "타인의 자유", 1, 3, tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-exist",
  tag: "5장 선택과 제약",
  question: "정말 못 바꿀까?",
  scenes: [
    { label: "하루", title: "고를 수 있는 2시간에서 출발한다", subtitle: "1절 · 시간표 (가정)",
      diagram: D([CLAIM(), DAY("accent"), N("choice", "고를 몫", "공부·휴식", 1, 1)]),
      takeaway: "**하루 24시간** 중 남은 것은 2시간",
      narration: "주장 한 줄은 바꿀 틈이 있다는 말이다. 하루 24시간 가운데 수면·노동·돌봄·통근을 빼면 남은 2시간이 공부나 휴식을 고를 몫이다.",
      mentions: ["주장 한 줄", "하루 24시간"] },
    { label: "구분", title: "조건과 가능성을 나눈다", subtitle: "2절 · 선택의 구조",
      diagram: D([CLAIM(), DAY(), COND, POSS]),
      takeaway: "**주어진 조건**이 **가능성**을 다 정하지는 않는다",
      narration: "주어진 조건은 선택의 범위를 제한하지만 앞으로 할 일을 전부 대신 정하지 않는다. 사람은 가능성을 해석해 고른다.",
      mentions: ["주어진 조건", "가능성"] },
    { label: "셈", title: "22시간과 4시간", subtitle: "3절 · 조건이 바뀐 뒤",
      diagram: D([CLAIM(), DAY(), COND, POSS, N("fixed", "묶인 시간", "22시간", 0, 2, "store"), N("adj", "조정 뒤", "4시간", 1, 2, "accent")]),
      takeaway: "통근·노동이 줄면 **4시간**이 된다",
      narration: "지금은 묶인 시간이 22시간이다. 통근과 노동이 1시간씩 줄면 조정 뒤에는 4시간이고, 여기에는 타인의 협조도 든다.",
      mentions: ["묶인 시간", "조정 뒤", "4시간"] },
    { label: "갈래", title: "여러 시대와 저자가 겹친다", subtitle: "4절 · 19~20세기",
      diagram: D([CLAIM(), DAY(), COND, POSS, N("c19", "19세기", "불안·가치", 0, 2, "accent"), N("c20", "20세기", "전쟁·억압", 1, 2, "accent")]),
      takeaway: "**19세기**와 **20세기**의 물음은 한 줄이 아니다",
      narration: "19세기에는 불안·신앙·가치를 물었고, 20세기에는 전쟁·식민주의·여성 억압이 겹친다. 같은 이론으로 합치지 않는다.",
      mentions: ["19세기", "20세기"] },
    { label: "두 실패", title: "탓하기도 단정하기도 지운다", subtitle: "5절 · 양쪽 실패",
      diagram: D([CLAIM("태도 탓일까?"), DAY(), COND, POSS, N("blame", "개인 탓", "구조를 가림", 0, 2, "warn"), N("none", "불가능 단정", "선택을 지움", 1, 2, "warn")]),
      takeaway: "**개인 탓**도 **불가능 단정**도 피한다",
      narration: "22시간의 조건까지 개인 탓으로 돌리면 구조가 가려지고, 불가능 단정은 남은 선택과 연대를 지운다.",
      mentions: ["개인 탓", "불가능 단정"] },
    { label: "이름", title: "세 가지에 이름을 붙인다", subtitle: "6절 · 사실성과 초월",
      diagram: D([...NAMED, BAD("accent")]),
      takeaway: "**나쁜 믿음**은 한쪽만 붙잡는 태도다",
      narration: "놓인 조건은 사실성, 해석하고 계획하는 움직임은 초월이다. 나쁜 믿음은 둘 중 하나만 붙잡아 자신을 속인다.",
      mentions: ["사실성", "초월", "나쁜 믿음"] },
    { label: "절차", title: "바꾸는 길을 나눠 고른다", subtitle: "7절 · 한 바퀴",
      diagram: D([...NAMED, BAD("muted"), N("deal", "협상", "근무 1시간", 1, 2, "accent"), N("join", "공동 행동", "돌봄 시간", 1, 3, "accent")]),
      takeaway: "**협상**과 **공동 행동**은 다른 길이다",
      narration: "혼자 바꾸는 2시간 밖에 협상으로 바뀌는 근무와 공동 행동이 필요한 돌봄이 있다. 고른 뒤에는 영향을 다시 본다.",
      mentions: ["협상", "공동 행동"] },
    { label: "개관", title: "학술 개관의 설명을 확인한다", subtitle: "8절 · Stanford 철학백과",
      diagram: D([...NAMED, BAD("muted"), SEP("accent")]),
      takeaway: "**SEP 개관**은 제약과 자유를 함께 말한다",
      narration: "SEP 개관은 사람이 조건에 제한받으면서도 다르게 해석해 앞을 정할 수 있다고 설명한다. 의지가 다 이긴다는 뜻은 아니다.",
      mentions: ["SEP 개관"] },
    { label: "타인", title: "자유를 관계에서 묻는다", subtitle: "9절 · 자기와 타자",
      diagram: D([...NAMED, BAD("muted"), SEP(), BEA("accent")]),
      takeaway: "**보부아르**는 타인의 자유를 함께 묻는다",
      narration: "보부아르를 읽는 강의 자료는 자기와 타자, 자유와 억압을 함께 놓는다. 억압 조건을 바꾸는 행동도 윤리에 든다.",
      mentions: ["보부아르"] },
    { label: "경계", title: "구호로 줄이지 않는다", subtitle: "10절 · 남는 한계",
      diagram: D([...NAMED, BAD("muted"), SEP("muted"), BEA(), N("lim", "성공 책임론", "쓰지 않음", 0, 3, "warn")]),
      takeaway: "**성공 책임론**으로 읽지 않는다",
      narration: "‘선택이 곧 나’를 성공 책임론으로 쓰지 않는다. 삶의 선택 폭은 노동·장애·식민주의·젠더·인종화에 따라 다르게 만들어진다.",
      mentions: ["성공 책임론"] },
  ],
};
