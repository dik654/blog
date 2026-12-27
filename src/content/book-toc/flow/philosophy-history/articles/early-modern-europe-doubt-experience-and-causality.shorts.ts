// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 3장 "땅과 관찰"의 셋째 글(장 흐름의 "인과와 경험" 칸, 66·99).
 * 주인공은 첫 칸의 ‘주장 한 줄’이고 분홍 원이 절 순서대로 움직인다. 당구공 10회는 본문의 가정 사례다.
 */
const ZOOM = { path: ["3권 철학사", "땅과 관찰", "인과와 경험"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role = "11번째도 B") => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 주장에서 시작해 상자를 ㄹ자 순서로 잇는다. 분홍 원은 마지막 선 위를 움직인다. */
const D = (nodes: ShortNode[]): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to], zoom: ZOOM };
};

const REC = (tone: Tone = "store") => N("rec", "관찰 10회", "B가 10/10", 1, 0, tone);
const DOUBT = (label = "의심", role = "믿음 보류", tone: Tone = "base") => N("doubt", label, role, 1, 1, tone);
const HABIT = (label = "경험·조건", role = "인상·규칙", tone: Tone = "base") => N("habit", label, role, 0, 1, tone);
const GAP = (role = "미관찰", tone: Tone = "warn") => N("gap", "11번째", role, 0, 2, tone);
const CAT = (role = "객관적 순서", tone: Tone = "base") => N("cat", "인과 범주", role, 0, 3, tone);

const NAMED = [CLAIM(), REC(), DOUBT("방법적 의심", "토대 찾기"), HABIT("인과 습관", "기대를 만듦"), GAP()];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-doubt",
  tag: "3장 인과와 경험",
  question: "열한 번째도 움직일까?",
  scenes: [
    { label: "장면", title: "열 번 본 뒤에 주장한다", subtitle: "1절 · 당구공 (가정)",
      diagram: D([CLAIM(), REC("accent"), DOUBT("의심", "?", "muted")]),
      takeaway: "**관찰 10회**는 필연성까지 보여 주지 않는다",
      narration: "주장 한 줄은 11번째에도 B가 움직인다는 말이다. 관찰 10회는 모두 그랬지만 원인을 묶는 필연성은 눈에 보이지 않았다.",
      mentions: ["주장 한 줄", "관찰 10회"] },
    { label: "구분", title: "의심과 경험의 일을 나눈다", subtitle: "2절 · 서로 다른 일",
      diagram: D([CLAIM(), REC(), DOUBT("의심", "믿음 보류", "accent"), HABIT("경험·조건", "인상·규칙", "accent")]),
      takeaway: "**의심**과 **경험·조건**은 서로 다른 일이다",
      narration: "의심은 흔들릴 믿음을 보류하고, 경험·조건을 묻는 쪽은 인상의 출처와 객관적 경험에 필요한 규칙을 따진다.",
      mentions: ["의심", "경험·조건"] },
    { label: "빈칸", title: "빈도와 필연 사이", subtitle: "3절 · 열한 번째",
      diagram: D([CLAIM(), REC(), DOUBT(), HABIT(), GAP("증명 아님")]),
      takeaway: "10/10이어도 **11번째**는 반드시가 아니다",
      narration: "10/10은 강한 기대를 주지만 11번째가 반드시 같다는 논리적 증명은 아니다.",
      mentions: ["11번째"] },
    { label: "무대", title: "지식의 무대가 바뀐다", subtitle: "4절 · 17~18세기 유럽",
      diagram: D([CLAIM(), REC(), DOUBT(), HABIT(), GAP(), N("sci", "새 과학", "기계론", 1, 2, "accent"), N("soc", "사회 조건", "제국·배제", 1, 3, "warn")]),
      takeaway: "**새 과학**은 **사회 조건**과 함께 읽는다",
      narration: "종교 갈등·인쇄·기계론의 새 과학이 권위를 흔들었고, 그 지식은 제국과 배제라는 사회 조건에도 놓여 있었다.",
      mentions: ["새 과학", "사회 조건"] },
    { label: "몸과 마음", title: "나눈 뒤에 남는 접촉 문제", subtitle: "5절 · 상호작용",
      diagram: D([CLAIM("마음≠몸"), REC(), DOUBT(), HABIT(), GAP(), N("mind", "몸과 마음", "어떻게 작용?", 1, 2, "accent"), N("crit", "당대 비판", "두 사람", 1, 3)]),
      takeaway: "**몸과 마음**을 나누면 작용을 설명해야 한다",
      narration: "몸과 마음을 나누면 상호작용 문제가 생긴다. 엘리자베스와 캐번디시의 당대 비판을 함께 읽는다.",
      mentions: ["몸과 마음", "당대 비판"] },
    { label: "이름", title: "세 도구에 이름을 붙인다", subtitle: "6절 · 의심·습관·범주",
      diagram: D([...NAMED, N("mind", "몸과 마음", "어떻게 작용?", 1, 2), N("crit", "당대 비판", "두 사람", 1, 3), CAT("객관적 순서", "accent")]),
      takeaway: "**인과 범주**는 타고나 아는 문장이 아니다",
      narration: "방법적 의심, 인과 습관, 인과 범주는 각각 토대 찾기, 기대 만들기, 객관적 순서의 일을 맡는다.",
      mentions: ["방법적 의심", "인과 습관", "인과 범주"] },
    { label: "세 질문", title: "같은 기록을 세 번 묻는다", subtitle: "7절 · 데카르트·흄·칸트",
      diagram: D([...NAMED, N("lab", "현대 실험", "오차·재현", 1, 2, "accent"), N("crit", "당대 비판", "두 사람", 1, 3, "muted"), CAT()]),
      takeaway: "세 질문과 **현대 실험**의 검증은 별도다",
      narration: "데카르트는 확실성을, 흄은 필연적 연결의 인상을, 칸트는 필요한 범주를 묻는다. 현대 실험은 따로 오차와 재현을 본다.",
      mentions: ["현대 실험"] },
    { label: "읽기", title: "체계와 비판을 함께 읽는다", subtitle: "8절 · MIT 24.01",
      diagram: D([...NAMED, N("mit", "MIT 과정", "24.01", 1, 2, "accent"), N("crit", "당대 비판", "서신·발췌", 1, 3, "accent"), CAT()]),
      takeaway: "**MIT 과정**은 비판자의 글도 읽기에 넣는다",
      narration: "MIT 과정은 데카르트·캐번디시·흄·칸트를 읽고, 서신과 발췌로 당대 비판을 함께 놓는다.",
      mentions: ["MIT 과정", "당대 비판"] },
    { label: "비교", title: "흄의 문제, 칸트의 답", subtitle: "9절 · 구분과 논쟁",
      diagram: D([...NAMED, N("cmp", "흄과 칸트", "차이가 남음", 1, 2, "accent"), N("crit", "당대 비판", "서신·발췌", 1, 3, "muted"), CAT("경험의 조건")]),
      takeaway: "**흄과 칸트**를 문제와 정답으로만 잇지 않는다",
      narration: "흄과 칸트 사이에는 해석 논쟁이 있다. 칸트는 특정 법칙을 배우는 일과 경험의 조건을 구분했다.",
      mentions: ["흄과 칸트", "경험의 조건"] },
    { label: "한계", title: "두 파 도식에 가두지 않는다", subtitle: "10절 · 남은 시간축",
      diagram: D([...NAMED, N("map", "합리·경험", "첫 길잡이", 1, 2, "warn"), N("rest", "남은 시간축", "정치·제국", 1, 3, "accent"), CAT()]),
      takeaway: "**합리·경험** 두 편이 근대 전체는 아니다",
      narration: "합리·경험 도식은 첫 길잡이다. 이 글은 한 줄만 맡고 정치·윤리·제국은 남은 시간축이다.",
      mentions: ["합리·경험", "남은 시간축"] },
  ],
};
