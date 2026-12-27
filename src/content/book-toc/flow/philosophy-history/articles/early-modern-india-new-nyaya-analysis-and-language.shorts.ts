// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 3장 "땅과 관찰"의 첫 글(장 흐름의 "표식과 관계" 칸).
 * 주인공은 첫 칸의 ‘주장 한 줄’이고 분홍 원이 절 순서대로 움직인다. 네 구획·표식·경작권은 본문의 가정 사례다.
 */
const ZOOM = { path: ["3권 철학사", "땅과 관찰", "표식과 관계"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
const D = (nodes: ShortNode[], edges: ShortEdge[]): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to], zoom: ZOOM };
};

const VAGUE = (tone: Tone = "base") => N("vague", "연못 옆", "어느 땅?", 1, 0, tone);
const SLOTS = (role: string, tone: Tone = "base") => N("slots", "네 칸", role, 1, 1, tone);
const MARKS = N("marks", "세 표식", "P·T·R", 0, 1);
const PLOT = (role: string, tone: Tone = "base") => N("plot", "B 구획", role, 0, 2, tone);
const SCHOOL = (role: string, tone: Tone = "base") => N("school", "새 나이야", role, 1, 2, tone);
const MODERN = (role: string, tone: Tone = "base") => N("modern", "현대 분석", role, 1, 3, tone);
const CHECK = (role: string, tone: Tone = "warn") => N("check", "증거 검사", role, 0, 3, tone);

const BASE = [E("claim", "vague"), E("vague", "slots"), E("slots", "marks"), E("marks", "plot")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-nyaya",
  tag: "3장 표식과 관계",
  question: "어느 땅의 어떤 권리?",
  scenes: [
    { label: "모호함", title: "‘연못 옆’은 땅을 정하지 못한다", subtitle: "1절 · 마을 기록 (가정)",
      diagram: D([CLAIM("아난드의 땅"), VAGUE("accent"), N("own", "아난드의 것", "어떤 권리?", 1, 1)], [E("claim", "vague")]),
      takeaway: "**연못 옆**이라는 말에는 경계가 없다",
      narration: "주장 한 줄은 ‘연못 옆 나무의 땅은 아난드의 것’이다. 연못 옆이 어느 거리인지, 아난드의 것이 어떤 권리인지 문장에 없다.",
      mentions: ["주장 한 줄", "연못 옆", "아난드의 것"] },
    { label: "네 칸", title: "대상·한정자·관계·인식 경로", subtitle: "2절 · 문장 열기",
      diagram: D([CLAIM("아난드의 땅"), VAGUE(), SLOTS("대상~경로", "accent")], [E("claim", "vague"), E("vague", "slots")]),
      takeaway: "문장을 **네 칸**으로 나눠 따로 묻는다",
      narration: "네 칸은 대상, 한정자, 관계, 인식 경로다. 말이 정밀해도 표식과 증언은 따로 검사해야 한다.",
      mentions: ["네 칸"] },
    { label: "사례", title: "표식 셋으로 B를 가리킨다", subtitle: "3절 · 가정한 네 구획",
      diagram: D([CLAIM("B는 아난드 것"), VAGUE("muted"), SLOTS("대상~경로"), MARKS, PLOT("네 곳 중 1", "accent")], BASE),
      takeaway: "(가정) **세 표식**의 관계로 **B 구획**을 특정한다",
      narration: "세 표식 연못 P·나무 T·길 R을 두면 ‘P의 동쪽이면서 T를 포함하고 R 북쪽’인 곳이 B 구획이다.",
      mentions: ["세 표식", "B 구획"] },
    { label: "전개", title: "약 네 세기 동안 말이 정교해진다", subtitle: "4절 · 강게샤 이후",
      diagram: D([CLAIM("B는 아난드 것"), VAGUE("muted"), SLOTS("대상~경로"), MARKS, PLOT("네 곳 중 1"), SCHOOL("약 네 세기", "accent")], [...BASE, E("plot", "school")]),
      takeaway: "**새 나이야**의 분석 언어는 강게샤 뒤로 세밀해졌다",
      narration: "이런 분석을 다듬은 새 나이야는 강게샤에서 라구나타·가다다라까지 약 네 세기 동안 발전했다.",
      mentions: ["새 나이야", "약 네 세기"] },
    { label: "이름", title: "닮았어도 같은 전통은 아니다", subtitle: "5절 · 분석이라는 이름",
      diagram: D([CLAIM("B는 아난드 것"), VAGUE("muted"), SLOTS("대상~경로"), MARKS, PLOT("네 곳 중 1"), SCHOOL("고유 문맥"), MODERN("닮은 면", "accent")], [...BASE, E("plot", "school"), E("school", "modern")]),
      takeaway: "**현대 분석**과 닮은 방법에도 고유한 문맥이 있다",
      narration: "현대 분석 철학과 닮은 면은 있다. 하지만 인도 내부의 논쟁과 해탈, 교육 제도라는 고유 문맥은 따로 적는다.",
      mentions: ["현대 분석", "고유 문맥"] },
    { label: "도구", title: "학파, 한정 관계, 인식 사건", subtitle: "6절 · 세 이름",
      diagram: D([CLAIM("B는 아난드 것"), VAGUE("muted"), SLOTS("한정 관계", "accent"), MARKS, PLOT("네 곳 중 1"), SCHOOL("인식 사건", "accent"), MODERN("닮은 면", "muted")], [...BASE, E("plot", "school")]),
      takeaway: "**한정 관계**와 **인식 사건**은 다른 것을 검사한다",
      narration: "한정 관계 분석은 대상을 특정하는 길을, 인식 사건 분석은 누가 어떤 통로로 알았는지를 살핀다.",
      mentions: ["한정 관계", "인식 사건"] },
    { label: "판정", title: "권리를 적고 증거를 다시 본다", subtitle: "7절 · 판정 순서",
      diagram: D([CLAIM("B 경작권 5년"), VAGUE("muted"), SLOTS("한정 관계"), MARKS, PLOT("경작권 5년", "accent"), SCHOOL("인식 사건"), CHECK("지도·증언")], [...BASE, E("plot", "check")]),
      takeaway: "**경작권 5년**을 적어도 **증거 검사**는 남는다",
      narration: "B에 경작권 5년과 시작 시점을 적는다. 그 뒤에도 지도 작성 시점, 표식 이동, 증언을 보는 증거 검사가 남는다.",
      mentions: ["경작권 5년", "증거 검사"] },
    { label: "근거", title: "철학 밖 분야에도 쓰인 기술", subtitle: "8절 · Stanford 개관",
      diagram: D([CLAIM("B 경작권 5년"), VAGUE("muted"), SLOTS("한정 관계"), MARKS, PLOT("경작권 5년"), SCHOOL("시학·법에도", "accent"), CHECK("지도·증언"), N("sep", "SEP 개관", "네 세기", 1, 3, "store")], [...BASE, E("plot", "check"), E("plot", "school")]),
      takeaway: "**SEP 개관**은 시학·언어학·법 이론에도 쓰였다고 한다",
      narration: "SEP 개관은 새 나이야의 기술이 시학·언어학·법 이론에도 적용됐다고 설명한다. 누구에게나 열린 언어였다고 말하지는 않는다.",
      mentions: ["SEP 개관", "새 나이야"] },
    { label: "비교", title: "우승자 대신 목표와 기준을 댄다", subtitle: "9절 · 여러 분석",
      diagram: D([CLAIM("B 경작권 5년"), VAGUE("muted"), SLOTS("한정 관계"), MARKS, PLOT("경작권 5년"), SCHOOL("목표·기준", "accent"), CHECK("지도·증언"), MODERN("현상학과 다름")], [...BASE, E("plot", "school"), E("school", "modern")]),
      takeaway: "비교는 **목표·기준**을 대조하는 일이다",
      narration: "20세기의 현대 분석 철학과 현상학도 방식이 다르다. 전통마다의 목표·기준을 대조한다.",
      mentions: ["현대 분석", "현상학", "목표·기준"] },
    { label: "범위", title: "새 나이야가 인도 전체는 아니다", subtitle: "10절 · 넓히지 않을 곳",
      diagram: D([CLAIM("B 경작권 5년"), N("rival", "경쟁 전통", "미맘사 등", 1, 0), SLOTS("한정 관계"), MARKS, PLOT("경작권 5년"), SCHOOL("전체는 아님", "warn"), CHECK("지도·증언"), N("symbol", "현대 기호", "전제 기록", 1, 3, "store")], [E("claim", "rival"), E("rival", "slots"), E("slots", "marks"), E("marks", "plot"), E("plot", "school"), E("school", "symbol")]),
      takeaway: "**새 나이야**를 인도 **전체**로 넓히지 않는다",
      narration: "미맘사 같은 경쟁 전통이 있었으므로 새 나이야는 인도 전체가 아니다. 이 그림의 ‘전체는 아님’이 그 뜻이다. 현대 기호로 옮길 때는 빠지는 전제 기록도 함께 둔다.",
      mentions: ["경쟁 전통", "새 나이야", "전체는 아님", "현대 기호", "전제 기록"] },
  ],
};
