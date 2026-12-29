import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸의 ‘주장 한 줄’을 두고 분홍 원이 다음 칸으로 움직인다.
 * 당구공 10회 관찰은 본문의 가정 사례다. 7절 머리는 SameRecordQuestionsViz가 맡는다.
 */
type Tone = ShortNode["tone"];
type Scene = ShortExplainerSpec["scenes"][number];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role = "11번째도 B") => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 주장에서 시작해 상자를 차례로 잇는 그림. 분홍 원은 마지막 선 위를 움직인다. 칸은 ㄹ자로 놓는다. */
const D = (nodes: ShortNode[]): Scene["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to] };
};

/* 1. 열 번의 관찰과 열한 번째 */
const SEEN = N("seen", "관찰 10회", "B가 10/10", 1, 0);
const NEXT = N("next", "11번째", "기대한다", 1, 1);
const LINK = N("link", "필연성", "보이지 않음", 0, 1, "warn");
export const PH_DOUBT_OVERVIEW: ShortExplainerSpec = {
  id: "ph-dbt-over",
  tag: "1절 인과의 빈칸",
  question: "원인도 눈에 보였을까?",
  scenes: [
    { label: "관찰", title: "열 번 모두 B가 움직였다", subtitle: "당구공 A와 B (가정)",
      diagram: D([CLAIM(), SEEN, { ...NEXT, role: "아직 없음", tone: "muted" }]),
      takeaway: "**관찰 10회**에서 B는 10/10 움직였다",
      narration: "주장 한 줄은 11번째도 B가 움직인다는 말이다. 손에 있는 것은 관찰 10회의 기록이다.",
      mentions: ["주장 한 줄", "관찰 10회"] },
    { label: "기대", title: "열한 번째를 기대한다", subtitle: "반복 뒤의 예상",
      diagram: D([CLAIM(), SEEN, NEXT]),
      takeaway: "**11번째**도 움직이리라 기대하게 된다",
      narration: "열 번을 보고 나면 11번째에도 B가 움직이리라고 기대한다.",
      mentions: ["11번째"] },
    { label: "빈칸", title: "본 것은 두 사건의 연속", subtitle: "원인을 묶는 것",
      diagram: D([CLAIM(), SEEN, NEXT, LINK]),
      takeaway: "**필연성**은 눈에 보인 것에 들어 있지 않다",
      narration: "눈에 들어온 것은 두 사건이 잇달아 일어나는 모습이고, 원인을 묶는 필연성 자체는 아니다.",
      mentions: ["필연성"] },
  ],
};

/* 2. 네 가지 일 */
const DOUBT = N("doubt", "방법적 의심", "믿음 보류", 1, 0);
const EMP = N("emp", "경험론", "어느 인상?", 1, 1);
const HUME = N("hume", "흄", "반복→습관", 0, 1);
const KANT = N("kant", "칸트", "인과 범주", 0, 2);
export const PH_DOUBT_BOX: ShortExplainerSpec = {
  id: "ph-dbt-box",
  tag: "2절 네 가지 일",
  question: "각자 무엇을 물을까?",
  scenes: [
    { label: "의심", title: "흔들릴 믿음을 잠시 보류한다", subtitle: "확실한 출발점 찾기",
      diagram: D([CLAIM(), DOUBT, { ...EMP, role: "?", tone: "muted" }]),
      takeaway: "**방법적 의심**은 확실한 출발점을 찾는 일",
      narration: "방법적 의심은 감각과 전승 가운데 흔들릴 수 있는 믿음을 잠시 보류한다.",
      mentions: ["방법적 의심"] },
    { label: "경험·습관", title: "관념은 어디에서 왔나", subtitle: "경험론과 흄",
      diagram: D([CLAIM(), DOUBT, EMP, HUME]),
      takeaway: "**흄**은 반복이 기대의 습관을 만든다고 본다",
      narration: "경험론은 관념이 어떤 인상에서 왔는지 묻고, 흄은 반복이 인과 기대의 습관을 만든다고 설명한다.",
      mentions: ["경험론", "흄"] },
    { label: "조건", title: "객관적 순서에 필요한 규칙", subtitle: "칸트의 답",
      diagram: D([CLAIM(), DOUBT, EMP, HUME, KANT]),
      takeaway: "**칸트**에게는 **인과 범주**가 있어야 순서를 경험한다",
      narration: "칸트는 사건을 객관적 순서로 경험하려면 인과 범주가 필요하다고 본다.",
      mentions: ["칸트", "인과 범주"] },
  ],
};

/* 3. 빈도와 필연 */
const FREQ = N("freq", "관찰 빈도", "10/10", 1, 0, "store");
const PROOF = N("proof", "논리 증명", "아직 아님", 1, 1, "warn");
const LAB = N("lab", "실험자", "조건 통제", 0, 1);
const ASK = N("ask", "철학자", "근거는 무엇?", 0, 2);
export const PH_DOUBT_CASE: ShortExplainerSpec = {
  id: "ph-dbt-case",
  tag: "3절 빈도와 필연",
  question: "10/10이면 증명일까?",
  scenes: [
    { label: "빈도", title: "열 번 중 열 번", subtitle: "관찰 기록 (가정)",
      diagram: D([CLAIM(), FREQ, { ...PROOF, role: "?", tone: "muted" }]),
      takeaway: "**관찰 빈도**는 10/10이다",
      narration: "A가 B를 친 10회 가운데 10회 B가 움직였으니 관찰 빈도는 10/10이다.",
      mentions: ["관찰 빈도"] },
    { label: "증명", title: "강한 기대와 증명은 다르다", subtitle: "11번째의 자리",
      diagram: D([CLAIM(), FREQ, PROOF]),
      takeaway: "11번째가 같다는 **논리 증명**은 아직 아니다",
      narration: "같은 조건에서 기대는 강하지만 11번째도 반드시 같다는 논리 증명까지는 아니다.",
      mentions: ["논리 증명"] },
    { label: "두 일", title: "법칙을 고치는 일과 근거를 묻는 일", subtitle: "실험과 철학",
      diagram: D([CLAIM(), FREQ, PROOF, LAB, ASK]),
      takeaway: "**실험자**는 법칙을 고치고 **철학자**는 근거를 묻는다",
      narration: "실험자는 마찰·질량·속도를 통제해 법칙을 개선한다. 철학자는 그 법칙이 무엇에 근거하는지 묻는다.",
      mentions: ["실험자", "철학자"] },
  ],
};

/* 4. 지식의 무대 */
const SHAKE = N("shake", "흔들린 권위", "종교·인쇄", 1, 0);
const MECH = N("mech", "기계론", "운동하는 물질", 1, 1);
const EMPIRE = N("empire", "제국", "항해·수탈", 0, 1, "warn");
const OUT = N("out", "학술 제도", "여성 등 배제", 0, 2, "warn");
export const PH_DOUBT_WORLD: ShortExplainerSpec = {
  id: "ph-dbt-world",
  tag: "4절 지식의 무대",
  question: "무엇이 흔들렸을까?",
  scenes: [
    { label: "권위", title: "지식과 권위의 관계가 흔들린다", subtitle: "갈등·인쇄·새 역학",
      diagram: D([CLAIM("누가 보증?"), SHAKE, { ...MECH, role: "?", tone: "muted" }]),
      takeaway: "**흔들린 권위**가 지식의 근거를 다시 묻게 한다",
      narration: "종교 갈등과 국가 형성, 항해, 인쇄, 천문학·역학의 변화로 흔들린 권위 앞에서 주장 한 줄을 누가 보증할지가 문제가 된다.",
      mentions: ["흔들린 권위", "주장 한 줄"] },
    { label: "기계론", title: "목적보다 운동하는 물질", subtitle: "자연을 설명하는 새 방식",
      diagram: D([CLAIM("누가 보증?"), SHAKE, MECH]),
      takeaway: "**기계론**은 자연을 물질의 운동 관계로 본다",
      narration: "기계론은 자연을 목적으로 설명하기보다 운동하는 물질의 관계로 설명하려 했다.",
      mentions: ["기계론"] },
    { label: "이면", title: "새 지식의 사회적 조건", subtitle: "제국과 배제",
      diagram: D([CLAIM("누가 보증?"), SHAKE, MECH, EMPIRE, OUT]),
      takeaway: "보편 이성은 **제국**과 배제의 조건과 함께 읽는다",
      narration: "새 지식은 제국의 항해·측량·수탈과 이어졌고, 학술 제도는 여성과 다수 집단을 배제했다.",
      mentions: ["제국", "학술 제도"] },
  ],
};

/* 5. 몸과 마음 */
const MIND = N("mind", "생각하는 마음", "비물질", 1, 0);
const BODY = N("body", "연장된 몸", "기계적 자연", 1, 1);
const TOUCH = N("touch", "상호작용", "어떻게 움직?", 0, 1, "warn");
const CRIT = N("crit", "당대 비판", "두 사람", 0, 2);
export const PH_DOUBT_NEED: ShortExplainerSpec = {
  id: "ph-dbt-need",
  tag: "5절 몸과 마음",
  question: "마음이 몸을 어떻게?",
  scenes: [
    { label: "구분", title: "마음과 몸을 둘로 나눈다", subtitle: "데카르트의 구분",
      diagram: D([CLAIM("마음≠몸"), MIND, BODY]),
      takeaway: "**생각하는 마음**과 **연장된 몸**을 나눈다",
      narration: "생각하는 마음과 연장된 몸을 구분하면 마음의 확실성과 기계적 자연을 함께 설명할 수 있다.",
      mentions: ["생각하는 마음", "연장된 몸"] },
    { label: "문제", title: "나눈 둘은 어떻게 만날까", subtitle: "접촉 문제",
      diagram: D([CLAIM("마음≠몸"), MIND, BODY, TOUCH]),
      takeaway: "나누고 나면 **상호작용** 문제가 생긴다",
      narration: "비물질적 마음이 몸을 어떻게 움직이느냐는 상호작용 문제는 남는다.",
      mentions: ["상호작용"] },
    { label: "비판", title: "동시대에 나온 반론", subtitle: "엘리자베스와 캐번디시",
      diagram: D([CLAIM("마음≠몸"), MIND, BODY, TOUCH, CRIT]),
      takeaway: "**당대 비판**을 함께 읽어야 경계가 보인다",
      narration: "당대 비판도 있었다. 엘리자베스는 편지에서 접촉 문제를 물었고, 캐번디시는 물질과 정신을 가르는 기계론을 비판했다.",
      mentions: ["당대 비판"] },
  ],
};

/* 6. 세 이름 */
const T1 = N("t1", "방법적 의심", "토대 찾기", 1, 0);
const T2 = N("t2", "인과 습관", "기대를 만듦", 1, 1);
const T3 = N("t3", "인과 범주", "객관적 순서", 0, 1);
const T4 = N("t4", "선험", "타고난 문장×", 0, 2, "warn");
export const PH_DOUBT_NAMES: ShortExplainerSpec = {
  id: "ph-dbt-names",
  tag: "6절 세 이름",
  question: "세 이름은 무슨 뜻?",
  scenes: [
    { label: "의심", title: "거짓이라 정하지 않고 보류", subtitle: "첫째 이름",
      diagram: D([CLAIM(), T1, { ...T2, role: "?", tone: "muted" }]),
      takeaway: "**방법적 의심**은 토대를 찾는 절차다",
      narration: "방법적 의심은 조금이라도 의심할 수 있는 믿음을 보류해 확실한 토대를 찾는다.",
      mentions: ["방법적 의심"] },
    { label: "습관", title: "반복이 기대를 만든다", subtitle: "둘째 이름",
      diagram: D([CLAIM(), T1, T2]),
      takeaway: "**인과 습관**은 마음의 작동이다",
      narration: "인과 습관은 반복된 앞뒤 관계가 다음 사건을 기대하게 만드는 마음의 작동이다.",
      mentions: ["인과 습관"] },
    { label: "범주", title: "경험에 필요한 이해의 규칙", subtitle: "셋째 이름",
      diagram: D([CLAIM(), T1, T2, T3, T4]),
      takeaway: "**선험**은 타고나 아는 문장이라는 뜻이 아니다",
      narration: "선험적 인과 범주는 사건을 객관적 시간 순서로 경험하는 데 필요한 규칙이다.",
      mentions: ["선험", "인과 범주"] },
  ],
};

/* 8. MIT 과정 */
const CANON = N("canon", "중심 체계", "데·흄·칸트", 1, 0);
const VOICE = N("voice", "동시대 비판", "서신·발췌", 1, 1);
const LATER = N("later", "과정 후반", "노예제·인종", 0, 1);
const OWN = N("own", "이 글 범위", "근대 인식론", 0, 2, "warn");
export const PH_DOUBT_SOURCE: ShortExplainerSpec = {
  id: "ph-dbt-source",
  tag: "8절 읽기 순서",
  question: "누구 목소리로 읽나?",
  scenes: [
    { label: "정전·비판", title: "체계와 비판을 함께 놓는다", subtitle: "MIT 24.01",
      diagram: D([CLAIM(), CANON, VOICE]),
      takeaway: "**중심 체계**와 **동시대 비판**을 잇는다",
      narration: "이 과정은 중심 체계를 읽으며 엘리자베스의 서신과 캐번디시의 발췌 같은 동시대 비판을 읽기 자료에 넣는다.",
      mentions: ["중심 체계", "동시대 비판"] },
    { label: "후반", title: "노예제와 인종론까지", subtitle: "더글러스·뒤부아·칸트",
      diagram: D([CLAIM(), CANON, VOICE, LATER]),
      takeaway: "**과정 후반**은 노예제와 인종 문제로 간다",
      narration: "과정 후반은 노예제(더글러스), 이중의식(뒤부아), 칸트의 인종론까지 다룬다.",
      mentions: ["과정 후반"] },
    { label: "범위", title: "이 글은 앞 구간만 맡는다", subtitle: "남은 문제는 다른 글에서",
      diagram: D([CLAIM(), CANON, VOICE, LATER, OWN]),
      takeaway: "**이 글 범위**는 근대 인식론 구간이다",
      narration: "이 글 범위는 근대 인식론까지라서 인종·식민 문제는 별도 글에서 이어 본다.",
      mentions: ["이 글 범위"] },
  ],
};

/* 9. 흄과 칸트 */
const HQ = N("hume", "흄의 비판", "인과를 의심", 1, 0);
const LAW = N("law", "특정 법칙", "경험에서 배움", 1, 1);
const COND = N("cond", "경험 조건", "원인이 있다", 0, 1);
const OPEN = N("open", "남는 차이", "문헌·시기", 0, 2, "warn");
export const PH_DOUBT_COMPARE: ShortExplainerSpec = {
  id: "ph-dbt-compare",
  tag: "9절 흄과 칸트",
  question: "칸트가 정답을 냈나?",
  scenes: [
    { label: "비판", title: "흄의 비판이 칸트를 깨웠다", subtitle: "『프롤레고메나』 서문",
      diagram: D([CLAIM("원인이 있다"), HQ, { ...LAW, role: "?", tone: "muted" }]),
      takeaway: "**흄의 비판**을 둘러싼 해석·시기 논쟁이 있다",
      narration: "칸트는 흄의 비판을 떠올리며 독단적 잠에서 깼다고 썼고, 이 문장의 해석과 시기는 논쟁거리다.",
      mentions: ["흄의 비판"] },
    { label: "구분", title: "배우는 법칙과 경험의 조건", subtitle: "칸트의 구분",
      diagram: D([CLAIM("원인이 있다"), HQ, LAW, COND]),
      takeaway: "**특정 법칙**과 **경험 조건**은 다르다",
      narration: "칸트는 특정 법칙을 경험에서 배우는 일과 모든 사건에 원인이 있다는 경험 조건을 구분했다.",
      mentions: ["특정 법칙", "경험 조건"] },
    { label: "차이", title: "문제와 정답으로 줄이지 않는다", subtitle: "남겨 둘 것",
      diagram: D([CLAIM("원인이 있다"), HQ, LAW, COND, OPEN]),
      takeaway: "**남는 차이**는 문헌과 시기를 좁혀 따진다",
      narration: "완전한 정답이라고만 쓰면 자연법칙·마음·형이상학을 둘러싼 차이가 지워진다.",
      mentions: ["남는 차이"] },
  ],
};

/* 10. 두 파 도식 */
const MAP = N("map", "합리·경험", "첫 길잡이", 1, 0);
const HIDE = N("hide", "가려지는 것", "영향·비판", 1, 1, "warn");
const SOC = N("soc", "사회적 배경", "식민·노예제", 0, 1);
const REST = N("rest", "남은 시간축", "정치·윤리", 0, 2);
export const PH_DOUBT_LIMITS: ShortExplainerSpec = {
  id: "ph-dbt-limits",
  tag: "10절 분류의 한계",
  question: "두 편이면 충분할까?",
  scenes: [
    { label: "도식", title: "두 파로 묶는 길잡이", subtitle: "교과서의 분류",
      diagram: D([CLAIM("근대 철학"), MAP, { ...HIDE, role: "?", tone: "muted" }]),
      takeaway: "**합리·경험** 도식은 첫 길잡이일 뿐이다",
      narration: "합리·경험 두 묶음은 처음 길을 찾는 데 쓰는 도식이다.",
      mentions: ["합리·경험"] },
    { label: "가림", title: "도식이 가리는 것", subtitle: "영향과 여성 철학자",
      diagram: D([CLAIM("근대 철학"), MAP, HIDE]),
      takeaway: "**가려지는 것**에는 교차 영향과 비판이 있다",
      narration: "각자의 방법과 변화, 교차 영향, 여성 철학자의 비판은 이 도식에서 가려진다.",
      mentions: ["가려지는 것"] },
    { label: "배경", title: "남겨 둔 배경과 시간축", subtitle: "이어서 다룰 것",
      diagram: D([CLAIM("근대 철학"), MAP, HIDE, SOC, REST]),
      takeaway: "이 글은 한 줄만 맡고 **남은 시간축**이 있다",
      narration: "식민지·노예제·종교와 공화정 논쟁도 사회적 배경이다. 정치·윤리·제국의 흐름은 따로 살펴야 한다.",
      mentions: ["사회적 배경", "남은 시간축"] },
  ],
};
