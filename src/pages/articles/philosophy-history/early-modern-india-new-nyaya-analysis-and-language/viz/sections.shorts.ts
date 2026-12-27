import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸의 ‘주장 한 줄’을 두고 분홍 원이 다음 칸으로 움직인다.
 * 땅 네 구획과 표식, 아난드의 권리는 본문의 가정 사례다. 3절 머리는 PlotNarrowingViz가 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 앞 칸에서 새 칸으로 분홍 원이 움직이는 한 장면의 그림 */
const D = (nodes: ShortNode[], edges: ShortEdge[], note?: string): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], marks: note ? [{ x: 144, y: 108, text: note }] : [], highlight: [last.to] };
};

/* 1. 모호한 문장 */
const Q1 = N("pond", "연못 옆", "거리는 얼마?", 1, 0);
const Q2 = N("tree", "나무의 땅", "경계? 물건?", 1, 1);
const Q3 = N("own", "아난드의 것", "어떤 권리?", 0, 1);
export const PH_NYAYA_OVERVIEW: ShortExplainerSpec = {
  id: "ph-ny-over",
  tag: "1절 모호한 말",
  question: "어느 땅을 말할까?",
  scenes: [
    { label: "연못 옆", title: "‘옆’은 방향도 거리도 없다", subtitle: "마을 기록 (가정)",
      diagram: D([CLAIM("아난드의 땅"), Q1], [E("claim", "pond")], "거리도 방향도 없다"),
      takeaway: "**연못 옆**만으로는 땅을 정하지 못한다",
      narration: "주장 한 줄에 적힌 연못 옆이라는 말에는 어느 연못인지, 어느 거리까지인지가 없다.",
      mentions: ["주장 한 줄", "연못 옆"] },
    { label: "나무", title: "나무가 경계인지 땅 안인지", subtitle: "같은 문장의 둘째 빈칸",
      diagram: D([CLAIM("아난드의 땅"), Q1, Q2], [E("claim", "pond"), E("pond", "tree")]),
      takeaway: "**나무의 땅**도 읽는 방법이 둘이다",
      narration: "나무의 땅이라고 할 때 그 나무가 경계선인지 땅 안의 물건인지 문장은 말하지 않는다.",
      mentions: ["나무의 땅"] },
    { label: "권리", title: "‘것’은 경작일까 처분일까", subtitle: "소유라는 말의 빈칸",
      diagram: D([CLAIM("아난드의 땅"), Q1, Q2, Q3], [E("claim", "pond"), E("pond", "tree"), E("tree", "own")]),
      takeaway: "**아난드의 것**이 어떤 권리인지도 빠져 있다",
      narration: "아난드의 것이라는 말은 경작권인지 처분권인지 가르지 않는다.",
      mentions: ["아난드의 것"] },
  ],
};

/* 2. 네 칸 */
const B1 = N("obj", "대상", "어느 땅?", 1, 0);
const B2 = N("qual", "한정자", "나무·연못", 1, 1);
const B3 = N("rel", "관계", "옆·소유", 0, 1);
const B4 = N("path", "인식 경로", "어떻게 알았나", 0, 2);
export const PH_NYAYA_BOX: ShortExplainerSpec = {
  id: "ph-ny-box",
  tag: "2절 네 칸",
  question: "문장에 무엇이 숨었나?",
  scenes: [
    { label: "대상", title: "먼저 어느 땅인지 묻는다", subtitle: "첫 칸",
      diagram: D([CLAIM("아난드의 땅"), B1], [E("claim", "obj")], "네 칸 가운데 첫 칸"),
      takeaway: "**대상** 칸은 어느 땅인지를 묻는다",
      narration: "주장 한 줄을 열면 먼저 대상이 나온다. 어느 땅을 말하는가?",
      mentions: ["주장 한 줄", "대상"] },
    { label: "한정·관계", title: "무엇으로 특정하고 어떻게 잇나", subtitle: "둘째·셋째 칸",
      diagram: D([CLAIM("아난드의 땅"), B1, B2, B3], [E("claim", "obj"), E("obj", "qual"), E("qual", "rel")]),
      takeaway: "**한정자**와 **관계**를 따로 적는다",
      narration: "한정자는 나무와 연못처럼 땅을 특정하는 것이고, 관계는 옆과 소유가 뜻하는 것이다.",
      mentions: ["한정자", "관계"] },
    { label: "경로", title: "그 관계를 어떻게 알았나", subtitle: "넷째 칸",
      diagram: D([CLAIM("아난드의 땅"), B1, B2, B3, B4], [E("claim", "obj"), E("obj", "qual"), E("qual", "rel"), E("rel", "path")]),
      takeaway: "**인식 경로**는 말이 정밀해도 따로 검사한다",
      narration: "인식 경로 칸에서는 기록·목격·추론을 본다. 표식이 옮겨졌거나 증언자에게 이해관계가 있을 수 있다.",
      mentions: ["인식 경로"] },
  ],
};

/* 4. 학파의 전개 */
const S1 = N("gan", "강게샤", "지식 수단 분석", 1, 0);
const S2 = N("later", "후대 학자", "범주·관계 수정", 1, 1);
const S3 = N("primer", "입문서", "17~18세기", 0, 1, "store");
export const PH_NYAYA_SCHOOL: ShortExplainerSpec = {
  id: "ph-ny-pic",
  tag: "4절 전개",
  question: "어떻게 정교해졌나?",
  scenes: [
    { label: "강게샤", title: "불교 인식론의 비판에 답한다", subtitle: "『진리 보석에 관한 성찰』",
      diagram: D([CLAIM("B는 아난드 것"), S1], [E("claim", "gan")], "강게샤 이후를 본다"),
      takeaway: "**강게샤**는 지식 수단을 다시 분석했다",
      narration: "주장 한 줄을 어떻게 아는지 따지는 도구를 강게샤가 다시 분석했다. 불교 인식론의 비판에 답하는 작업이었다.",
      mentions: ["주장 한 줄", "강게샤"] },
    { label: "후대", title: "전문 용어가 더 세밀해진다", subtitle: "라구나타·자갓디샤·가다다라",
      diagram: D([CLAIM("B는 아난드 것"), S1, S2], [E("claim", "gan"), E("gan", "later")]),
      takeaway: "**후대 학자**들이 범주와 언어 관계를 고쳤다",
      narration: "라구나타·자갓디샤·가다다라 같은 후대 학자들이 존재 범주와 언어 관계를 고쳤다.",
      mentions: ["후대 학자"] },
    { label: "입문서", title: "어려운 언어를 가르치는 책", subtitle: "약 네 세기의 전개",
      diagram: D([CLAIM("B는 아난드 것"), S1, S2, S3], [E("claim", "gan"), E("gan", "later"), E("later", "primer")]),
      takeaway: "17~18세기에는 **입문서**도 나왔다",
      narration: "학파는 약 네 세기 동안 발전했고 17~18세기에는 입문서도 나왔다. 정교함을 곧장 과잉이라 단정하기는 이르다.",
      mentions: ["입문서", "17~18세기"] },
  ],
};

/* 5. 분석이라는 이름 */
const M1 = N("work", "새 나이야", "대상·관계 분해", 1, 0);
const M2 = N("modern", "현대 분석", "닮은 면", 1, 1);
const M3 = N("context", "고유 문맥", "해탈·교육", 0, 1, "store");
export const PH_NYAYA_NEED: ShortExplainerSpec = {
  id: "ph-ny-need",
  tag: "5절 이름",
  question: "같은 분석일까?",
  scenes: [
    { label: "작업", title: "대상과 관계, 지식의 조건을 나눈다", subtitle: "새 나이야가 한 일",
      diagram: D([CLAIM("B는 아난드 것"), M1], [E("claim", "work")], "문장을 나누는 작업"),
      takeaway: "**새 나이야**는 문장을 세밀하게 분해했다",
      narration: "새 나이야는 주장 한 줄이 가리키는 대상, 속성과 관계, 지식이 생긴 조건을 나눴다.",
      mentions: ["새 나이야", "주장 한 줄"] },
    { label: "닮음", title: "알아볼 면이 있어도 같지는 않다", subtitle: "학회·언어·문제 목록",
      diagram: D([CLAIM("B는 아난드 것"), M1, M2], [E("claim", "work"), E("work", "modern")]),
      takeaway: "**현대 분석**과 닮은 면이 곧 같은 전통은 아니다",
      narration: "현대 분석 철학자가 알아볼 만한 면은 있지만 같은 학회·언어·문제 목록을 가졌다는 뜻은 아니다.",
      mentions: ["현대 분석"] },
    { label: "문맥", title: "닮은 방법 옆에 문맥을 적는다", subtitle: "선행판으로 만들지 않기",
      diagram: D([CLAIM("B는 아난드 것"), M1, M2, M3], [E("claim", "work"), E("work", "modern"), E("modern", "context")]),
      takeaway: "**고유 문맥**은 닮은 방법과 따로 적는다",
      narration: "인도 내부의 논쟁, 해탈과 지식의 관계, 산스크리트 교육은 고유 문맥으로 남긴다.",
      mentions: ["고유 문맥"] },
  ],
};

/* 6. 세 이름 */
const T1 = N("school", "새 나이야", "학파", 1, 0);
const T2 = N("limit", "한정 관계", "문장 도구", 1, 1);
const T3 = N("event", "인식 사건", "지식 검사", 0, 1);
export const PH_NYAYA_NAMES: ShortExplainerSpec = {
  id: "ph-ny-name",
  tag: "6절 세 도구",
  question: "무엇에 이름을 붙이나?",
  scenes: [
    { label: "학파", title: "두 전통을 잇는 기술 언어", subtitle: "나이야와 바이셰시카",
      diagram: D([CLAIM("B는 아난드 것"), T1], [E("claim", "school")], "먼저 학파의 이름"),
      takeaway: "**새 나이야**는 학파의 이름이다",
      narration: "주장 한 줄을 다루는 새 나이야는 나이야의 인식론과 바이셰시카의 존재 범주를 이은 전통이다.",
      mentions: ["새 나이야", "주장 한 줄"] },
    { label: "한정 관계", title: "무엇이 대상을 특정하는지 표시한다", subtitle: "문장 도구",
      diagram: D([CLAIM("B는 아난드 것"), T1, T2], [E("claim", "school"), E("school", "limit")]),
      takeaway: "**한정 관계** 분석은 특정하는 길을 단계별로 적는다",
      narration: "한정 관계 분석은 어떤 성질과 관계가 대상을 특정하는지 단계별로 표시한다.",
      mentions: ["한정 관계"] },
    { label: "인식 사건", title: "누가 어떤 통로로 알았나", subtitle: "지식 검사",
      diagram: D([CLAIM("B는 아난드 것"), T1, T2, T3], [E("claim", "school"), E("school", "limit"), E("limit", "event")]),
      takeaway: "**인식 사건** 분석은 오류 원인까지 살핀다",
      narration: "인식 사건 분석은 누가 무엇을 어떤 통로로 알았고 오류 원인이 없는지를 살핀다.",
      mentions: ["인식 사건"] },
  ],
};

/* 7. 판정 순서 */
const P1 = N("narrow", "후보 좁히기", "네 곳 → B", 1, 0);
const P2 = N("right", "권리 적기", "경작권 5년", 1, 1);
const P3 = N("check", "증거 검사", "지도·증언", 0, 1, "warn");
export const PH_NYAYA_MECHANISM: ShortExplainerSpec = {
  id: "ph-ny-mech",
  tag: "7절 판정 순서",
  question: "어떤 순서로 판정하나?",
  scenes: [
    { label: "좁히기", title: "동쪽, 포함, 북쪽으로 B를 정한다", subtitle: "가정한 네 구획",
      diagram: D([CLAIM("B는 아난드 것"), P1], [E("claim", "narrow")], "첫 판정: 어느 땅"),
      takeaway: "**후보 좁히기**로 B 구획을 특정한다",
      narration: "주장 한 줄의 대상을 정하는 후보 좁히기다. P 동쪽, T 포함, R 북쪽을 차례로 붙여 B를 남긴다.",
      mentions: ["주장 한 줄", "후보 좁히기", "B"] },
    { label: "권리", title: "권리 종류와 시작 시점을 적는다", subtitle: "‘것’을 풀어 쓰기",
      diagram: D([CLAIM("B 경작권 5년"), P1, P2], [E("claim", "narrow"), E("narrow", "right")]),
      takeaway: "**권리 적기**에서 경작권 5년을 기록한다",
      narration: "권리 적기에서는 경작권 5년이라는 종류와 그 시작 시점을 함께 남긴다.",
      mentions: ["권리 적기", "경작권 5년"] },
    { label: "검사", title: "틀린 관계를 알아도 원인은 남는다", subtitle: "증거를 따로 확인",
      diagram: D([CLAIM("B 경작권 5년"), P1, P2, P3], [E("claim", "narrow"), E("narrow", "right"), E("right", "check")]),
      takeaway: "**증거 검사**는 언어가 대신하지 못한다",
      narration: "증거 검사에서는 지도 작성 시점, 표식 이동, 기록자의 지각과 증언을 본다. 기술 언어가 거짓 증언을 복원하지는 않는다.",
      mentions: ["증거 검사"] },
  ],
};

/* 8. 근거 */
const O1 = N("sep", "SEP 개관", "초기 근대 인도", 1, 0, "store");
const O2 = N("field", "쓰인 분야", "시학·법 등", 1, 1);
const O3 = N("social", "접근 기회", "별도 사회사", 0, 1, "warn");
export const PH_NYAYA_SOURCE: ShortExplainerSpec = {
  id: "ph-ny-src",
  tag: "8절 근거",
  question: "어디까지 확인되나?",
  scenes: [
    { label: "개관", title: "두 전통을 잇고 네 세기 발전했다", subtitle: "Stanford 철학백과",
      diagram: D([CLAIM("네 세기 발전"), O1], [E("claim", "sep")], "근거부터 확인"),
      takeaway: "**SEP 개관**은 약 네 세기의 전개를 설명한다",
      narration: "네 세기 발전이라는 주장 한 줄의 근거는 SEP 개관이다. 11~12세기 무렵 두 전통을 잇고 강게샤 뒤로 발전했다고 설명한다.",
      mentions: ["SEP 개관", "주장 한 줄", "네 세기"] },
    { label: "분야", title: "철학 밖에서도 쓰였다", subtitle: "시학·언어학·법 이론",
      diagram: D([CLAIM("네 세기 발전"), O1, O2], [E("claim", "sep"), E("sep", "field")]),
      takeaway: "**쓰인 분야**에는 시학·언어학·법 이론이 있다",
      narration: "개관이 드는 쓰인 분야는 시학·언어학·법 이론이다.",
      mentions: ["쓰인 분야"] },
    { label: "빈칸", title: "누가 배울 수 있었는지는 다른 물음", subtitle: "개관이 말하지 않는 것",
      diagram: D([CLAIM("네 세기 발전"), O1, O2, O3], [E("claim", "sep"), E("sep", "field"), E("field", "social")]),
      takeaway: "**접근 기회**는 개관만으로 알 수 없다",
      narration: "지역과 카스트·성별에 따른 접근 기회는 별도 사회사가 필요하다.",
      mentions: ["접근 기회"] },
  ],
};

/* 9. 비교 */
const V1 = N("nyaya", "새 나이야", "정밀한 방법", 1, 0);
const V2 = N("others", "20세기", "분석·현상학", 1, 1);
const V3 = N("aim", "대조할 것", "목표·증명 기준", 0, 1, "store");
export const PH_NYAYA_COMPARE: ShortExplainerSpec = {
  id: "ph-ny-cmp",
  tag: "9절 비교",
  question: "누가 먼저인지가 핵심?",
  scenes: [
    { label: "넓은 뜻", title: "분석은 부분 분해보다 넓다", subtitle: "Stanford의 분석 개념사",
      diagram: D([CLAIM("B는 아난드 것"), V1], [E("claim", "nyaya")], "분석의 넓은 뜻"),
      takeaway: "**새 나이야**도 정밀한 방법을 발전시켰다",
      narration: "주장 한 줄의 숨은 관계와 전제를 드러내는 것도 분석이다. 새 나이야는 현대 독자도 알아볼 방법을 발전시켰다고 설명된다.",
      mentions: ["새 나이야", "주장 한 줄"] },
    { label: "다른 방식", title: "20세기에도 방식은 하나가 아니었다", subtitle: "분석 철학과 현상학",
      diagram: D([CLAIM("B는 아난드 것"), V1, V2], [E("claim", "nyaya"), E("nyaya", "others")]),
      takeaway: "**20세기** 분석 철학과 현상학도 서로 다르다",
      narration: "20세기의 분석 철학과 현상학 역시 서로 다른 분석 방식을 만들었다.",
      mentions: ["20세기"] },
    { label: "대조", title: "우승자 대신 목표와 기준을 본다", subtitle: "비교의 목적",
      diagram: D([CLAIM("B는 아난드 것"), V1, V2, V3], [E("claim", "nyaya"), E("nyaya", "others"), E("others", "aim")]),
      takeaway: "**대조할 것**은 목표와 증명 기준이다",
      narration: "대조할 것은 누가 먼저였는지가 아니라 대상·관계·지식 조건을 나누는 목표와 증명 기준이다.",
      mentions: ["대조할 것", "증명 기준"] },
  ],
};

/* 10. 범위 */
const L1 = N("rival", "경쟁 전통", "미맘사 등", 1, 0);
const L2 = N("symbol", "현대 기호", "일부 선명", 1, 1);
const L3 = N("lost", "빠지는 전제", "함께 기록", 0, 1, "warn");
export const PH_NYAYA_LIMITS: ShortExplainerSpec = {
  id: "ph-ny-lim",
  tag: "10절 범위",
  question: "어디까지 대표하나?",
  scenes: [
    { label: "전통", title: "인도 철학은 새 나이야만이 아니다", subtitle: "경쟁 전통과 지역 언어",
      diagram: D([CLAIM("B는 아난드 것"), L1], [E("claim", "rival")], "함께 있던 전통들"),
      takeaway: "**경쟁 전통**은 서로 도구를 빌리고 비판했다",
      narration: "주장 한 줄을 따지는 길은 하나가 아니었다. 미맘사·베단타·불교·자이나 같은 경쟁 전통과 지역 언어의 철학이 있었다.",
      mentions: ["주장 한 줄", "경쟁 전통", "미맘사"] },
    { label: "기호", title: "술어논리 기호를 얹어 보면", subtitle: "선명해지는 일부",
      diagram: D([CLAIM("B는 아난드 것"), L1, L2], [E("claim", "rival"), E("rival", "symbol")]),
      takeaway: "**현대 기호**는 일부 관계를 선명하게 할 수 있다",
      narration: "현대 기호로 옮기면 일부 관계는 선명해질 수 있다.",
      mentions: ["현대 기호"] },
    { label: "전제", title: "대응되지 않는 것도 적는다", subtitle: "번역의 기록",
      diagram: D([CLAIM("B는 아난드 것"), L1, L2, L3], [E("claim", "rival"), E("rival", "symbol"), E("symbol", "lost")]),
      takeaway: "**빠지는 전제**를 번역 옆에 남긴다",
      narration: "원문의 인식론·해탈·논쟁 제도는 빠지는 전제가 될 수 있어 함께 기록한다.",
      mentions: ["빠지는 전제"] },
  ],
};
