import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸의 ‘주장 한 줄’을 두고 분홍 원이 다음 칸으로 움직인다. 3절 머리는 BonusSplitViz가 맡는다.
 * 보너스 100·직원 10명은 본문의 가정 사례다. 학파·강의를 그린 그림의 선은 계승이 아니라 읽는 순서라 화살표를 두지 않는다.
 */
type Tone = ShortNode["tone"];
type Scene = ShortExplainerSpec["scenes"][number];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role = "전 직원에게 지급") => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 상자를 차례로 잇고 분홍 원을 마지막 선 위에 둔다. dir "none"은 순서 관계를 주장하지 않는 선이다. */
const D = (nodes: ShortNode[], dir: ShortEdge["dir"] = "forward"): Scene["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id, dir }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to] };
};
const S = (label: string, title: string, subtitle: string, diagram: Scene["diagram"], takeaway: string, narration: string, mentions: readonly string[]): Scene =>
  ({ label, title, subtitle, diagram, takeaway, narration, mentions });

/* 1절 */
const PROMISE = N("promise", "공개 약속", "직원 10명", 1, 0, "store");
const PAID = N("paid", "실제 지급", "정규직 6명", 1, 1);
const OUT = N("out", "계약직 4명", "몫 0", 0, 1, "warn");
export const PH_CRIT_OVERVIEW: ShortExplainerSpec = {
  id: "ph-crit-over",
  tag: "1절 약속과 어긋남",
  question: "정말 모두가 받았을까?",
  scenes: [
    S("약속", "모든 직원에게 같은 기준", "회사의 말 (가정)", D([CLAIM(), PROMISE, { ...PAID, role: "아직 안 봄", tone: "muted" }]),
      "**공개 약속**의 대상은 직원 10명이다", "주장 한 줄은 전 직원에게 지급한다는 말이다. 공개 약속은 직원 10명을 가리킨다.", ["주장 한 줄", "공개 약속"]),
    S("실제", "평가에는 여섯 명만", "보너스 예산 100", D([CLAIM(), PROMISE, PAID]),
      "**실제 지급**은 정규직 6명에게만 간다", "예산 100을 받은 사람은 정규직 6명뿐이고, 한 사람 몫은 약 16.7이다.", ["실제 지급"]),
    S("어긋남", "같은 일을 한 네 사람", "빠진 몫", D([CLAIM(), PROMISE, PAID, OUT]),
      "**계약직 4명**의 몫은 0이다", "같은 일을 한 계약직 4명은 평가 대상에서 빠져 받은 것이 없다.", ["계약직 4명"]),
    S("물음", "왜 당연해 보일까", "비판이 묻는 것", D([CLAIM(), PROMISE, PAID, OUT, N("why", "당연해 보임", "왜 그럴까?", 0, 2, "accent")]),
      "어긋남이 **당연해 보임**까지 묻는다", "비판이론은 약속과 실제의 모순을 찾고, 그것이 왜 당연해 보임에 이르렀는지 분석한다.", ["당연해 보임"]),
  ],
};

/* 2절 */
const BOX1 = N("p", "평등 기준", "회사가 공개", 1, 0, "store");
const BOX2 = N("c", "계약·인사", "대상을 가름", 1, 1);
const BOX3 = N("w", "반복 설명", "원래 없다", 0, 1, "warn");
const BOX4 = N("f", "바꿀 힘", "고칠 수 있나?", 0, 2, "accent");
export const PH_CRIT_BOX: ShortExplainerSpec = {
  id: "ph-crit-box",
  tag: "2절 네 갈래",
  question: "모순은 어떻게 버틸까?",
  scenes: [
    S("약속", "공개한 기준을 적는다", "첫째", D([CLAIM(), BOX1, { ...BOX2, role: "다음에 봄", tone: "muted" }]),
      "먼저 **평등 기준**을 적는다", "주장 한 줄을 회사가 공개한 평등 기준으로 적어 둔다.", ["평등 기준", "주장 한 줄"]),
    S("제도", "절차가 대상을 가른다", "둘째", D([CLAIM(), BOX1, BOX2]),
      "**계약·인사** 절차를 본다", "계약·인사 절차가 고용 형태에 따라 평가 대상을 다르게 만든다.", ["계약·인사"]),
    S("생각", "배제가 정상이 되는 말", "셋째", D([CLAIM(), BOX1, BOX2, BOX3]),
      "**반복 설명**이 배제를 정상으로 만든다", "계약직은 원래 없다는 반복 설명 속에서 배제가 정상으로 받아들여진다.", ["반복 설명"]),
    S("힘", "당사자가 고칠 수 있나", "넷째", D([CLAIM(), BOX1, BOX2, BOX3, BOX4]),
      "**바꿀 힘**이 당사자에게 있는지 확인한다", "자료를 모으고 이의를 제기해 규칙을 고칠 수 있는지가 바꿀 힘의 문제다.", ["바꿀 힘"]),
  ],
};

/* 4절 */
const HOR = N("hor", "호르크하이머", "전통·비판 구분", 1, 0, "accent");
const ADO = N("ado", "아도르노", "함께 분석", 1, 1);
const MAR = N("mar", "마르쿠제", "욕구·기술", 0, 1);
const HAB = N("hab", "하버마스", "의사소통", 0, 2);
const HON = N("hon", "호네트", "인정 갈등", 1, 2);
export const PH_CRIT_WORLD: ShortExplainerSpec = {
  id: "ph-crit-world",
  tag: "4절 갈라진 길",
  question: "비판이론은 하나일까?",
  scenes: [
    S("구분", "지식이 놓인 조건을 묻는다", "1930년대 연구소", D([CLAIM(), HOR, { ...ADO, role: "다음 장면", tone: "muted" }], "none"),
      "**호르크하이머**는 두 이론을 구분했다", "호르크하이머는 지식이 놓인 사회적 조건과 해방의 목적을 함께 물었다.", ["호르크하이머"]),
    S("분석", "이성과 욕구를 따진다", "같은 학파, 다른 물음", D([CLAIM(), HOR, ADO, MAR], "none"),
      "**아도르노**와 **마르쿠제**의 물음은 다르다", "아도르노는 호르크하이머와 함께 도구적 이성이 커지는 문제를 분석했고, 마르쿠제는 욕구와 기술, 해방의 관계를 다뤘다.", ["아도르노", "마르쿠제"]),
    S("전환", "초점이 옮겨 간다", "뒤의 세대", D([CLAIM(), HOR, ADO, MAR, HAB, HON], "none"),
      "**하버마스**와 **호네트**는 초점을 옮겼다", "하버마스는 의사소통과 민주적 정당화로, 호네트는 인정의 갈등으로 나아갔다.", ["하버마스", "호네트"]),
    S("재질문", "비판이론에도 다시 묻는다", "계급·유럽 중심의 한계", D([CLAIM(), HOR, ADO, MAR, HAB, HON, N("fem", "페미니즘", "한계 비판", 1, 3, "accent"), N("dec", "탈식민 이론", "한계 비판", 0, 3, "accent")], "none"),
      "**페미니즘**·**탈식민 이론**도 관점을 되물었다", "페미니즘·인종 비판·탈식민 이론은 계급 중심과 유럽 중심의 한계를 비판했다.", ["페미니즘", "탈식민 이론"]),
  ],
};

/* 5절 */
const SAY = N("say", "원래 제외", "당연하다는 말", 1, 0, "warn");
const HABIT = N("habit", "분류·예산", "이어진 관행", 1, 1);
const FEAR = N("fear", "승진·두려움", "기대와 마음", 0, 1);
const ORDER = N("order", "다른 길?", "없어 보인다", 0, 2, "warn");
export const PH_CRIT_NEED: ShortExplainerSpec = {
  id: "ph-crit-need",
  tag: "5절 당연함",
  question: "왜 당연하게 들릴까?",
  scenes: [
    S("말", "한 문장이 정당화한다", "‘계약직은 안 받는다’", D([CLAIM(), SAY, { ...HABIT, role: "다음에 봄", tone: "muted" }]),
      "**원래 제외**라는 말은 문장 하나에 그치지 않는다", "원래 제외라는 말은 전 직원에게 지급한다는 주장과 부딪힌다.", ["원래 제외"]),
    S("얽힘", "관행과 마음이 겹친다", "제도 안의 생활", D([CLAIM(), SAY, HABIT, FEAR]),
      "**분류·예산**과 **승진·두려움**이 함께 작동한다", "고용 분류·예산 관행에 승진·두려움 같은 기대와 마음이 더해진다.", ["분류·예산", "승진·두려움"]),
    S("질서", "선택지가 안 보인다", "그럴 수 있다", D([CLAIM(), SAY, HABIT, FEAR, ORDER]),
      "**다른 길?**이 없는 듯 보일 수 있다", "이런 결합은 다른 길?을 묻기 어렵게 지금 규칙을 질서처럼 보이게 할 수 있다.", ["다른 길?"]),
    S("자기검사", "비판자도 검사받는다", "함께 놓을 것", D([CLAIM(), SAY, HABIT, FEAR, ORDER, N("voice", "경험·반론", "당사자의 것", 1, 2, "accent"), N("critic", "비판자 위치", "다시 검사", 1, 3, "accent")]),
      "**경험·반론**과 **비판자 위치**를 함께 본다", "비판자가 혼자 진짜 생각을 안다고 선언하면 또 다른 지배가 된다. 당사자의 경험·반론, 약속, 자료를 놓고 비판자 위치도 검사한다.", ["경험·반론", "비판자 위치"]),
  ],
};

/* 6절 */
const IMM = N("imm", "내재적 비판", "약속 대 실제", 1, 0, "accent");
const IDE = N("ide", "이데올로기", "자연스러움", 1, 1, "accent");
const INS = N("ins", "도구적 이성", "수단 계산", 0, 1, "accent");
export const PH_CRIT_NAMES: ShortExplainerSpec = {
  id: "ph-crit-names",
  tag: "6절 세 도구",
  question: "각각 무엇을 찾을까?",
  scenes: [
    S("내재적", "스스로 인정한 기준과 대조", "첫 도구", D([CLAIM(), IMM, { ...IDE, role: "다음 도구", tone: "muted" }]),
      "**내재적 비판**은 모순을 드러낸다", "내재적 비판은 전 직원이라는 기준과 6명 지급이라는 작동을 맞대어 본다.", ["내재적 비판"]),
    S("이데올로기", "모순을 가리는 것", "둘째 도구", D([CLAIM(), IMM, IDE]),
      "**이데올로기** 비판은 자연스러움을 분석한다", "이데올로기 비판은 지배를 자연스럽게 보이게 하는 지식·문화·습관·감정을 분석한다.", ["이데올로기"]),
    S("도구적", "계산이 물음을 밀어낸다", "셋째 도구", D([CLAIM(), IMM, IDE, INS]),
      "**도구적 이성**은 수단 계산만 앞세운다", "도구적 이성은 100을 빨리 나누는 수단 계산이 다른 질문을 밀어내는 상태다.", ["도구적 이성"]),
    S("물음", "밀려난 질문을 되찾는다", "예산 100 사례", D([CLAIM(), IMM, IDE, INS, N("ask", "누가 정했나", "왜 4명 제외", 0, 2, "warn")]),
      "**누가 정했나**를 계산이 대신할 수 없다", "왜 4명을 뺐는가, 목표는 누가 정했나를 다시 묻는다.", ["누가 정했나"]),
  ],
};

/* 7절 */
const M1 = N("find", "약속 확인", "규칙과 공지", 1, 0, "store");
const M2 = N("gap", "모순 확인", "10명 중 6명", 1, 1, "warn");
const M3 = N("trace", "원인 추적", "점수·발언권", 0, 1);
const M4 = N("fix", "공동 수정", "100을 새로", 0, 2, "accent");
export const PH_CRIT_MECH: ShortExplainerSpec = {
  id: "ph-crit-mech",
  tag: "7절 바꾸는 과정",
  question: "설명하면 끝일까?",
  scenes: [
    S("약속", "‘모든 직원’을 찾는다", "취업규칙과 공지", D([CLAIM(), M1, { ...M2, role: "아직 안 셈", tone: "muted" }]),
      "**약속 확인**이 처음이다", "약속 확인은 취업규칙과 공지에서 모든 직원이라는 말을 찾는 일이다.", ["약속 확인"]),
    S("모순", "빠진 네 사람을 센다", "실제 평가 대상", D([CLAIM(), M1, M2]),
      "**모순 확인**: 4명이 빠졌다", "모순 확인에서는 평가된 6명과 빠진 4명을 대조한다.", ["모순 확인"]),
    S("원인", "누가 발언권을 얻나", "고용 분류", D([CLAIM(), M1, M2, M3]),
      "**원인 추적**은 고용 분류를 따라간다", "원인 추적은 고용 분류에 따라 누가 점수와 발언권을 얻는지 본다.", ["원인 추적"]),
    S("수정", "당사자와 대안을 만든다", "예산 100", D([CLAIM(), M1, M2, M3, M4]),
      "**공동 수정**에는 당사자가 들어간다", "공동 수정은 당사자들과 대안을 만들고 100을 다시 배분하는 일이다.", ["공동 수정"]),
    S("결과", "다음 평가를 본다", "한 번으로 끝나지 않는다", D([CLAIM(), M1, M2, M3, M4, N("after", "결과 확인", "임금·보복", 1, 2, "accent")]),
      "**결과 확인**까지가 변화의 과정이다", "결과 확인에서는 임금·계약 갱신·보복이 어떻게 달라졌는지 본다.", ["결과 확인"]),
  ],
};

/* 8절 */
const RES = N("res", "내부 규범", "관행·자기 이해", 1, 0, "store");
const CRIS = N("cris", "모순·위기", "급진적 변화", 1, 1, "accent");
const EXC = N("exc", "배제적 약속", "일 수도 있다", 0, 1, "warn");
const NEEDS = N("needs", "바뀐 요구", "기준은 무엇?", 0, 2, "warn");
export const PH_CRIT_SOURCE: ShortExplainerSpec = {
  id: "ph-crit-source",
  tag: "8절 SEP 개관",
  question: "기준은 어디서 올까?",
  scenes: [
    S("출발", "이미 있는 자원에서", "Stanford 철학백과", D([CLAIM(), RES, { ...CRIS, role: "다음에 봄", tone: "muted" }]),
      "**내부 규범**에서 출발한다", "개관의 설명에 따르면 내재적 비판은 사회 안의 내부 규범에서 시작한다.", ["내부 규범"]),
    S("변화", "승인에서 멈추지 않는다", "같은 개관", D([CLAIM(), RES, CRIS]),
      "**모순·위기**에서 변화를 찾는다", "관행을 그대로 승인하지 않고 모순·위기를 짚어 급진적 변화를 찾는다.", ["모순·위기"]),
    S("어려움", "약속 자체가 문제라면", "남는 물음", D([CLAIM(), RES, CRIS, EXC, NEEDS]),
      "**배제적 약속**과 **바뀐 요구**는 어려움이다", "배제적 약속일 수 있고, 지배가 바뀐 요구를 만들었다면 기준을 다시 물어야 한다.", ["배제적 약속", "바뀐 요구"]),
    S("이견", "답은 하나로 모이지 않았다", "비판이론 내부", D([CLAIM(), RES, CRIS, EXC, NEEDS, N("dis", "남은 이견", "규범·폭로", 1, 2, "accent")]),
      "**남은 이견**이 있다", "보편 규범·계보·폭로의 역할을 두고 남은 이견이 이어진다.", ["남은 이견"]),
  ],
};

/* 9절 */
const HEG = N("heg", "헤겔", "자유·소외·인정", 1, 0, "store");
const MARX = N("marx", "마르크스주의", "다시 읽기", 1, 1);
const FRA = N("fra", "프랑크푸르트", "학파", 0, 1);
const FEMI = N("femi", "페미니즘", "·탈식민 논의", 0, 2);
export const PH_CRIT_HEGEL: ShortExplainerSpec = {
  id: "ph-crit-hegel",
  tag: "9절 Oxford 강의",
  question: "그대로 물려받았을까?",
  scenes: [
    S("개념", "세 말과 내부 비판", "헤겔에서", D([CLAIM(), HEG, { ...MARX, role: "다음 장면", tone: "muted" }], "none"),
      "**헤겔**의 개념부터 읽는다", "강의는 헤겔의 자유·소외·인정과 내재적 비판을 읽는다.", ["헤겔"]),
    S("갈래", "여러 전통에 걸친다", "강의의 배열", D([CLAIM(), HEG, MARX, FRA, FEMI], "none"),
      "**마르크스주의**에서 **페미니즘**까지 걸친다", "마르크스주의, 프랑크푸르트 학파, 페미니즘·탈식민 논의가 함께 놓인다.", ["마르크스주의", "프랑크푸르트", "페미니즘"]),
    S("선택", "쓰는 것과 비판하는 것", "후대 이론", D([CLAIM(), HEG, MARX, FRA, FEMI, N("use", "가져온 것", "전체론·내부 비판", 1, 2, "accent"), N("drop", "비판한 것", "목적론·화해", 1, 3, "warn")], "none"),
      "**가져온 것**과 **비판한 것**이 함께 있다", "후대 이론이 가져온 것은 전체론과 내부 비판이고, 비판한 것은 목적론과 화해의 결론이다.", ["가져온 것", "비판한 것"]),
  ],
};

/* 10절 */
const EARLY = N("early", "초기 문헌", "유럽 남성 경험", 1, 0, "warn");
const BLANK = N("blank", "덜 다룬 것", "식민·젠더 등", 1, 1, "warn");
const UNIT = N("unit", "기본 단위", "노동·공론장", 0, 1, "accent");
export const PH_CRIT_LIMITS: ShortExplainerSpec = {
  id: "ph-crit-limits",
  tag: "10절 자기 검사",
  question: "누가 빠져 있었을까?",
  scenes: [
    S("치우침", "말한 사람이 좁았다", "초기 프랑크푸르트학파", D([CLAIM(), EARLY, { ...BLANK, role: "다음에 봄", tone: "muted" }]),
      "**초기 문헌**은 한쪽 경험에 치우쳤다", "초기 문헌의 중심은 유럽 남성 지식인의 경험이었다.", ["초기 문헌"]),
    S("빈칸", "충분히 다루지 못했다", "다섯 문제", D([CLAIM(), EARLY, BLANK]),
      "**덜 다룬 것**이 있었다", "식민주의·인종·젠더·장애·돌봄은 덜 다룬 것에 든다.", ["덜 다룬 것"]),
    S("수정", "덧붙이기를 넘어", "후대 비판", D([CLAIM(), EARLY, BLANK, UNIT]),
      "**기본 단위** 자체를 고쳤다", "후대 비판은 노동·합리성·공론장이라는 기본 단위를 고쳤다.", ["기본 단위"]),
    S("권한", "표만 고쳐서는 안 된다", "보너스 사례", D([CLAIM(), EARLY, BLANK, UNIT, N("say", "자료·발언", "당사자에게", 0, 2, "accent"), N("safe", "보복 방지", "규칙 수정권", 1, 2, "accent")]),
      "**자료·발언**과 **보복 방지**를 함께 본다", "당사자를 듣지 않고 배분표만 고치면 해방이 아니다. 자료·발언, 보복 방지, 규칙 수정권을 함께 확인한다.", ["자료·발언", "보복 방지"]),
  ],
};
