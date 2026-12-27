import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸의 ‘주장 한 줄’에서 분홍 원이 다음 칸으로 움직인다.
 * 팀 대화방과 여섯 메시지는 본문의 가정 사례다. 3절 머리는 ReadingTwiceViz가 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");

/** 칸을 놓은 순서대로 잇고, 마지막 선에서 분홍 원이 움직이는 그림 */
const D = (nodes: ShortNode[], note?: string, next?: ShortNode): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  // next는 다음에 볼 칸을 흐리게 미리 놓은 것이다. 분홍 원은 거기까지 가지 않는다.
  return { nodes: next ? [...nodes, { ...next, tone: "muted" }] : nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], marks: note ? [{ x: 144, y: 254, text: note }] : [], highlight: [last.to] };
};

/* 1. 앞 메시지에 따라 갈리는 뜻 */
const O1 = N("cancel", "취소할까?", "앞말 하나", 1, 0);
const O2 = N("keep", "회의 유지", "가까운 뜻", 1, 1);
const O3 = N("files", "자료만?", "다른 앞말", 0, 1);
const O4 = N("change", "내용 변경", "시간은 유지", 0, 2);
export const PH_HERM_OVERVIEW: ShortExplainerSpec = {
  id: "ph-he-over",
  tag: "1절 세 단어",
  question: "‘그대로’는 무엇?",
  scenes: [
    { label: "세 단어", title: "앞말이 ‘취소할까요?’였다면", subtitle: "팀 대화방 (가정)",
      diagram: D([CLAIM("회의 그대로"), O1], "(가정)"),
      takeaway: "**취소할까?** 뒤라면 유지에 가깝다",
      narration: "주장 한 줄은 ‘내일 회의 그대로’다. 바로 앞말이 취소할까요였다고 해 보자.",
      mentions: ["주장 한 줄", "취소할까?"] },
    { label: "유지", title: "회의를 그대로 연다는 뜻", subtitle: "첫 번째 앞말",
      diagram: D([CLAIM("회의 그대로"), O1, O2], "(가정)"),
      takeaway: "이때는 **회의 유지**로 읽기 쉽다",
      narration: "취소를 물은 뒤라면 그대로는 회의 유지라는 뜻에 가깝다.",
      mentions: ["회의 유지"] },
    { label: "바꾸기", title: "앞말이 달라지면 뜻도 달라진다", subtitle: "‘자료만 바꿀까요?’",
      diagram: D([CLAIM("회의 그대로"), O1, O2, O3, O4], "(가정)"),
      takeaway: "**내용 변경**과 함께 읽힐 수도 있다",
      narration: "앞말이 자료만?이었다면, 곧 ‘자료만 바꿀까요?’였다면 시간은 유지하고 내용 변경을 하자는 말일 수 있다.",
      mentions: ["자료만?", "내용 변경"] },
  ],
};

/* 2. 네 가지를 차례로 */
const B1 = N("usage", "문장", "문법·쓰임", 1, 0);
const B2 = N("talk", "대화 전체", "앞뒤 6개", 1, 1);
const B3 = N("guess", "독자 예상", "시간? 안건?", 0, 1);
const B4 = N("ask", "새 질문", "예상을 수정", 0, 2);
export const PH_HERM_BOX: ShortExplainerSpec = {
  id: "ph-he-box",
  tag: "2절 네 가지",
  question: "뜻은 어디에 있나?",
  scenes: [
    { label: "문장", title: "문법과 보통 쓰임부터", subtitle: "첫 확인",
      diagram: D([CLAIM("회의 그대로"), B1], undefined, B2),
      takeaway: "**문장**의 문법과 쓰임을 먼저 본다",
      narration: "주장 한 줄을 열면 먼저 문장의 문법과 보통 쓰임이 나온다.",
      mentions: ["주장 한 줄", "문장"] },
    { label: "전체", title: "앞뒤 말과 일정, 두 사람 관계", subtitle: "둘째 확인",
      diagram: D([CLAIM("회의 그대로"), B1, B2]),
      takeaway: "**대화 전체**를 놓고 다시 본다",
      narration: "다음에는 대화 전체를 본다. 앞뒤 6개 메시지, 회의 일정, 말한 사람과 듣는 사람의 관계를 확인한다.",
      mentions: ["대화 전체"] },
    { label: "예상", title: "독자는 이미 짐작하며 읽는다", subtitle: "시간·장소·안건",
      diagram: D([CLAIM("회의 그대로"), B1, B2, B3]),
      takeaway: "**독자 예상**이 읽기에 먼저 들어와 있다",
      narration: "독자 예상은 그대로가 시간, 장소, 안건 가운데 무엇인지 미리 짚는다.",
      mentions: ["독자 예상"] },
    { label: "질문", title: "틀리면 고치고 다시 읽는다", subtitle: "왕복",
      diagram: D([CLAIM("다시 읽는다"), B1, B2, B3, B4]),
      takeaway: "**새 질문**이 예상을 고치고 뜻을 바꾼다",
      narration: "새 단서가 새 질문을 낳는다. 고친 전체 이해로 주장 한 줄을 다시 읽으니 같은 자리를 맴도는 실패와는 다르다.",
      mentions: ["새 질문", "주장 한 줄"] },
  ],
};

/* 4. 넓어진 질문. 우열이나 대체의 순서가 아니다. */
const P1 = N("schl", "슐라이어", "문법·저자", 1, 0);
const P2 = N("dil", "딜타이", "삶의 표현", 1, 1);
const P3 = N("heid", "하이데거", "존재 구조", 0, 1);
const P4 = N("gad", "가다머", "중립점 없음", 0, 2);
const P5 = N("ric", "리쾨르", "의심·설명", 1, 2);
export const PH_HERM_PICTURE: ShortExplainerSpec = {
  id: "ph-he-pic",
  tag: "4절 넓어진 물음",
  question: "무엇을 이해하려 했나?",
  scenes: [
    { label: "저자", title: "문법과 저자의 개별 표현", subtitle: "슐라이어마허",
      diagram: D([CLAIM("이해란?"), P1], undefined, P2),
      takeaway: "**문법·저자**를 함께 이해하려 했다",
      narration: "주장 한 줄을 이해한다는 말부터 보자. 슐라이어마허는 문법과 저자의 개별 표현을 함께 이해하려 했다. 그림의 슐라이어는 그를 줄여 적은 것이다.",
      mentions: ["주장 한 줄", "문법·저자", "슐라이어"] },
    { label: "삶·존재", title: "방법의 물음에서 존재의 물음으로", subtitle: "딜타이와 하이데거",
      diagram: D([CLAIM("이해란?"), P1, P2, P3]),
      takeaway: "**하이데거**는 이해를 존재 구조로 옮겼다",
      narration: "딜타이는 역사적 삶의 표현을 이해하는 방법을 물었고, 하이데거는 이해를 인간 존재의 기본 구조로 옮겼다.",
      mentions: ["딜타이", "하이데거", "존재 구조"] },
    { label: "대화", title: "바깥의 중립 지점은 없다", subtitle: "가다머와 리쾨르",
      diagram: D([CLAIM("이해란?"), P1, P2, P3, P4, P5], "우열의 순서가 아니다"),
      takeaway: "**우열의 순서가 아니다**: 조건이 달라진 논쟁",
      narration: "가다머는 전통과 언어 바깥의 중립 지점이 없다고 봤고, 리쾨르는 의심과 설명, 이야기와 자기를 연결했다.",
      mentions: ["가다머", "리쾨르"] },
  ],
};

/* 5. 선이해의 시험 */
const E1 = N("pre", "선이해", "일정 유지", 1, 0);
const E2 = N("check", "맞춰 보기", "권한·기록", 1, 1);
const E3 = N("ground", "근거 차이", "더 잘 설명", 0, 1);
const E4 = N("erased", "지운 목소리", "기록 밖", 0, 2, "warn");
export const PH_HERM_NEED: ShortExplainerSpec = {
  id: "ph-he-need",
  tag: "5절 선이해",
  question: "아무 해석이나 될까?",
  scenes: [
    { label: "선이해", title: "회의 문화를 아는 사람의 첫 읽기", subtitle: "질문의 출발점",
      diagram: D([CLAIM("일정 유지?"), E1], undefined, E2),
      takeaway: "**선이해**는 질문을 시작하게 한다",
      narration: "팀 문화를 아는 사람은 주장 한 줄을 선이해에 따라 일정 유지로 먼저 읽는다.",
      mentions: ["주장 한 줄", "선이해", "일정 유지"] },
    { label: "시험", title: "맞지 않으면 고친다", subtitle: "권한과 앞뒤 기록",
      diagram: D([CLAIM("일정 유지?"), E1, E2]),
      takeaway: "**권한·기록**과 맞춰 보아야 한다",
      narration: "맞춰 보기에서 권한 관계나 앞뒤 기록과 어긋나면 선이해를 고친다.",
      mentions: ["맞춰 보기", "선이해"] },
    { label: "근거", title: "해석마다 근거의 무게가 다르다", subtitle: "반례에 답하는가",
      diagram: D([CLAIM("일정 유지?"), E1, E2, E3, E4]),
      takeaway: "**근거 차이**는 남고, 지운 목소리도 따진다",
      narration: "해석이 여럿이어도 근거 차이는 남는다. 권력이 지운 목소리가 있는지도 근거를 판단할 때 넣는다.",
      mentions: ["근거 차이", "지운 목소리"] },
  ],
};

/* 6. 세 이름 */
const T1 = N("circle", "순환", "부분↔전체", 1, 0);
const T2 = N("pre", "선이해", "읽기 전 기대", 1, 1);
const T3 = N("fusion", "지평 융합", "새 문맥", 0, 1);
export const PH_HERM_NAMES: ShortExplainerSpec = {
  id: "ph-he-name",
  tag: "6절 세 이름",
  question: "무엇을 구분하나?",
  scenes: [
    { label: "순환", title: "부분을 전체로, 다시 부분으로", subtitle: "해석학적 순환",
      diagram: D([CLAIM("다시 읽는다"), T1], undefined, T2),
      takeaway: "**순환**은 고쳐 가며 오가는 일이다",
      narration: "주장 한 줄을 전체에 비추어 읽고 고친 전체로 다시 읽는 왕복이 해석학적 순환이다.",
      mentions: ["주장 한 줄", "순환"] },
    { label: "선이해", title: "읽기 전에 이미 가진 것", subtitle: "언어·경험·기대",
      diagram: D([CLAIM("다시 읽는다"), T1, T2]),
      takeaway: "**선이해**는 숨기지 않고 시험한다",
      narration: "선이해는 읽기 전 기대를 비롯해 이미 지닌 언어와 경험이다. 가다머의 선판단 개념은 이 출발점을 시험하라는 문제를 연다.",
      mentions: ["선이해", "읽기 전 기대"] },
    { label: "지평", title: "흡수도 복귀도 아니다", subtitle: "지평 융합",
      diagram: D([CLAIM("다시 읽는다"), T1, T2, T3]),
      takeaway: "**지평 융합**은 새 문맥을 만든다",
      narration: "지평 융합은 과거를 지금에 흡수하거나 과거로 돌아가는 일이 아니라, 대화 속에서 새 문맥이 생기는 과정이다.",
      mentions: ["지평 융합", "새 문맥"] },
  ],
};

/* 7. 네 번 적기 */
const M1 = N("first", "첫 가정", "모두 유지", 1, 0);
const M2 = N("clue", "반대 단서", "6개·달력", 1, 1);
const M3 = N("ask", "확인 질문", "결정권자", 0, 1);
const M4 = N("again", "답 뒤 읽기", "다시 읽는다", 0, 2);
const M5 = N("rule", "쓰기 규칙", "시간·새 파일", 1, 2, "store");
export const PH_HERM_MECHANISM: ShortExplainerSpec = {
  id: "ph-he-mech",
  tag: "7절 읽기 절차",
  question: "오해를 어떻게 줄일까?",
  scenes: [
    { label: "가정", title: "첫째, 가정을 적는다", subtitle: "모두 유지",
      diagram: D([CLAIM("모두 유지?"), M1], undefined, M2),
      takeaway: "**첫 가정**을 눈에 보이게 적는다",
      narration: "주장 한 줄에 대한 첫 가정은 모두 유지다.",
      mentions: ["주장 한 줄", "첫 가정", "모두 유지"] },
    { label: "단서", title: "둘째, 맞지 않는 것을 찾는다", subtitle: "메시지와 달력",
      diagram: D([CLAIM("모두 유지?"), M1, M2]),
      takeaway: "**반대 단서**를 메시지와 달력에서 찾는다",
      narration: "앞뒤 6개 메시지와 달력에서 반대 단서를 찾는다.",
      mentions: ["반대 단서"] },
    { label: "질문", title: "셋째, 고치고 묻는다", subtitle: "시간 유지·자료 변경",
      diagram: D([CLAIM("자료는 변경?"), M1, M2, M3]),
      takeaway: "고친 해석도 **확인 질문**을 거친다",
      narration: "해석을 시간 유지, 자료 변경으로 고치고 결정권자에게 확인 질문을 보낸다.",
      mentions: ["확인 질문", "결정권자"] },
    { label: "규칙", title: "넷째, 답 뒤에 다시 읽는다", subtitle: "다음 이해의 자료",
      diagram: D([CLAIM("시간은 유지"), M1, M2, M3, M4, M5], "(가정)"),
      takeaway: "**쓰기 규칙**이 다음 이해의 자료가 된다",
      narration: "답 뒤 읽기를 거쳐 다음부터는 시간은 그대로, 자료는 새 파일처럼 쓰자는 쓰기 규칙을 만든다.",
      mentions: ["답 뒤 읽기", "쓰기 규칙"] },
  ],
};

/* 8. 개관의 설명 */
const S1 = N("text", "텍스트", "해석 원리", 1, 0);
const S2 = N("being", "인간 존재", "자기 해석", 1, 1);
const S3 = N("field", "분야 규칙", "법·역사 등", 0, 1, "store");
export const PH_HERM_SOURCE: ShortExplainerSpec = {
  id: "ph-he-src",
  tag: "8절 학술 개관",
  question: "범위가 어떻게 넓어졌나?",
  scenes: [
    { label: "원리", title: "텍스트 해석의 원리에서", subtitle: "Stanford 개관",
      diagram: D([CLAIM("해석이란?"), S1], undefined, S2),
      takeaway: "출발은 **텍스트** 해석의 원리다",
      narration: "주장 한 줄은 해석이란 무엇인가다. Stanford 개관은 텍스트 해석 원리에서 시작한다고 설명한다.",
      mentions: ["주장 한 줄", "텍스트", "해석 원리"] },
    { label: "존재", title: "자기 해석의 철학으로", subtitle: "이어진 물음, 다른 목표",
      diagram: D([CLAIM("해석이란?"), S1, S2]),
      takeaway: "**인간 존재**를 다루는 철학으로 전개됐다",
      narration: "개관에 따르면 인간 존재와 자기 해석을 다루는 철학으로 전개됐다. 네 사람의 대상과 목표가 같다는 뜻은 아니다.",
      mentions: ["인간 존재", "자기 해석"] },
    { label: "분야", title: "증거 규칙은 대신하지 않는다", subtitle: "법·역사·문학·번역",
      diagram: D([CLAIM("해석이란?"), S1, S2, S3]),
      takeaway: "**분야 규칙**과 함께 써야 한다",
      narration: "법·역사, 문학, 번역의 분야 규칙을 철학적 해석학이 대신해 주지는 않는다.",
      mentions: ["분야 규칙", "법·역사"] },
  ],
};

/* 9. 양쪽의 변화 */
const F1 = N("reader", "독자 생각", "익숙한 쪽", 1, 0);
const F2 = N("text", "문헌", "낯선 쪽", 1, 1);
const F3 = N("new", "새 문맥", "양쪽 새 관계", 0, 1);
const F4 = N("power", "권력 차이", "누구 기준?", 0, 2, "warn");
export const PH_HERM_COMPARE: ShortExplainerSpec = {
  id: "ph-he-comp",
  tag: "9절 지평 융합",
  question: "누가 바뀌나?",
  scenes: [
    { label: "두 쪽", title: "익숙한 생각과 낯선 문헌", subtitle: "대화 상대와 쟁점",
      diagram: D([CLAIM("회의 그대로"), F1, F2]),
      takeaway: "**독자 생각**과 **문헌**이 쟁점에서 만난다",
      narration: "주장 한 줄을 두고 독자 생각과 문헌이 만난다. Stanford의 가다머 개관은 이해를 협상으로 설명한다.",
      mentions: ["주장 한 줄", "독자 생각", "문헌"] },
    { label: "새 문맥", title: "어느 한쪽도 그대로가 아니다", subtitle: "동화와 다른 점",
      diagram: D([CLAIM("회의 그대로"), F1, F2, F3]),
      takeaway: "**새 문맥**에서 양쪽 관계가 달라진다",
      narration: "새 문맥이 생기면 익숙했던 생각과 낯설었던 문헌이 모두 전과 다른 관계에 놓인다.",
      mentions: ["새 문맥"] },
    { label: "권력", title: "대화만으로 지워지지 않는 것", subtitle: "발언·보존·번역",
      diagram: D([CLAIM("회의 그대로"), F1, F2, F3, F4]),
      takeaway: "**권력 차이**는 따로 물어야 한다",
      narration: "말할 기회, 기록 보존, 번역 권한이 몰리면 권력 차이가 남는다. 누구 기준? 곧 누구의 지평이 공통 기준이 되었는지 묻는다.",
      mentions: ["권력 차이", "누구 기준?"] },
  ],
};

/* 10. 침묵과 사실 */
const L1 = N("left", "남은 문헌", "일부의 기록", 1, 0);
const L2 = N("silent", "침묵", "동의 아님", 1, 1, "warn");
const L3 = N("cond", "기록 조건", "생산·보존", 0, 1);
const L4 = N("fact", "대조 사실", "날짜·수량", 0, 2, "store");
const L5 = N("fix", "고칠 절차", "자료를 남김", 1, 2);
export const PH_HERM_LIMITS: ShortExplainerSpec = {
  id: "ph-he-lim",
  tag: "10절 한계",
  question: "무엇을 놓칠 수 있나?",
  scenes: [
    { label: "남은 것", title: "남은 문헌이 전부는 아니다", subtitle: "검열·문맹·식민 통치·분업",
      diagram: D([CLAIM("모두 동의?"), L1], "(가정)"),
      takeaway: "**남은 문헌** 밖에도 경험이 있다",
      narration: "주장 한 줄이 모두 동의했다는 말이라고 해 보자. 남은 문헌만 읽으면 기록되지 못한 경험을 놓칠 수 있다.",
      mentions: ["주장 한 줄", "남은 문헌"] },
    { label: "침묵", title: "말이 없다고 동의는 아니다", subtitle: "기록이 만들어진 조건",
      diagram: D([CLAIM("모두 동의?"), L1, L2, L3], "(가정)"),
      takeaway: "**침묵**은 동의가 아니다",
      narration: "침묵을 동의로 읽지 않고, 기록 조건 곧 생산과 보존의 사정을 함께 조사한다.",
      mentions: ["침묵", "기록 조건"] },
    { label: "사실", title: "대조할 수 있는 것은 따로", subtitle: "의미 논쟁과 구분",
      diagram: D([CLAIM("모두 동의?"), L1, L2, L3, L4, L5], "(가정)"),
      takeaway: "**대조 사실**은 해석으로 뭉개지 않는다",
      narration: "날짜와 수량 같은 대조 사실은 의미 논쟁과 구분하고, 틀린 해석을 고칠 절차를 남긴다.",
      mentions: ["대조 사실", "고칠 절차"] },
  ],
};
