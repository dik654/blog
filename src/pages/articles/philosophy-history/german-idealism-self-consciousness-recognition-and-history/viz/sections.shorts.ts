import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 첫 칸의 ‘주장 한 줄’에서 분홍 원이 다음 칸으로 움직인다.
 * 책상 60분과 연구자 가·나는 본문의 설명용 가정 사례다. 3절 머리는 DeskRuleViz가 맡는다.
 */
type Tone = ShortNode["tone"];
type Scene = ShortExplainerSpec["scenes"][number];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 주장에서 시작해 상자를 차례로 잇는다. 분홍 원은 마지막 선 위를 움직인다. 칸은 ㄹ자로 놓는다. */
const D = (nodes: ShortNode[]): Scene["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((to, i) => ({ from: nodes[i].id, to: to.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], highlight: [last.to] };
};

/* 1절 */
const GA = N("ga", "연구자 가", "60분", 1, 0);
const NA = N("na", "연구자 나", "0분", 1, 1, "warn");
const BOTH = N("both", "함께 따를까", "안 된다", 0, 1, "warn");
const THREE = N("three", "세 철학자", "다른 물음", 0, 2);
const OV = CLAIM("먼저면 내 60분");
export const PH_GID_OVERVIEW: ShortExplainerSpec = {
  id: "ph-gid-over",
  tag: "1절 책상 하나",
  question: "혼자 쓰면 자유일까?",
  scenes: [
    { label: "독차지", title: "먼저 온 사람이 60분을 다 쓴다", subtitle: "연구자 가·나 (가정)",
      diagram: D([OV, GA, NA]),
      takeaway: "**연구자 가**가 **60분**을 쓰면 나는 **0분**이다",
      narration: "주장 한 줄은 먼저 왔으면 60분이 내 것이라는 말이다. 연구자 가가 60분을 다 쓰면 그에게는 자유로워 보이지만 연구자 나의 몫은 0분이다.",
      mentions: ["주장 한 줄", "연구자 가", "60분", "연구자 나", "0분"] },
    { label: "규칙", title: "둘이 함께 따를 규칙이 될까", subtitle: "같은 권리를 가진 주체",
      diagram: D([OV, GA, NA, BOTH]),
      takeaway: "**함께 따를까**? 같은 권리가 있다면 **안 된다**",
      narration: "연구자 나도 같은 권리를 가진 주체라면, 함께 따를까 하는 물음에 답은 ‘안 된다’이다.",
      mentions: ["함께 따를까", "안 된다", "연구자 나"] },
    { label: "세 갈래", title: "칸트 뒤의 여러 시도", subtitle: "피히테·셸링·헤겔",
      diagram: D([OV, GA, NA, BOTH, THREE]),
      takeaway: "**세 철학자**는 서로 **다른 물음**을 던졌다",
      narration: "세 철학자 가운데 피히테는 자아를 활동으로 보았고, 셸링은 자연과 정신의 갈림을 다시 물었고, 헤겔은 자유가 타인과 제도 속에서 실제가 되는 길을 좇았다. 던진 것은 서로 다른 물음이다.",
      mentions: ["세 철학자", "다른 물음"] },
  ],
};

/* 2절 */
const Q1 = N("q1", "경험의 조건", "무엇이 먼저?", 1, 0);
const Q2 = N("q2", "이유와 행동", "어떤 주체?", 1, 1);
const Q3 = N("q3", "자연", "생성의 질서?", 0, 1);
const Q4 = N("q4", "상호 인정", "혼자 충분?", 0, 2);
const BC = CLAIM("나는 자유롭다");
export const PH_GID_BOX: ShortExplainerSpec = {
  id: "ph-gid-box",
  tag: "2절 네 물음",
  question: "무엇을 따로 물을까?",
  scenes: [
    { label: "조건·주체", title: "대상 판단과 행동하는 나", subtitle: "첫째·둘째 물음",
      diagram: D([BC, Q1, Q2]),
      takeaway: "**경험의 조건**과 **이유와 행동**은 다른 물음이다",
      narration: "첫째는 경험의 조건, 곧 대상을 판단하려면 무엇이 먼저 작동해야 하는가다. 둘째는 나를 이유와 행동의 주체로 어떻게 이해할지다.",
      mentions: ["경험의 조건", "이유와 행동"] },
    { label: "자연", title: "자연을 무엇으로 볼까", subtitle: "셋째 물음",
      diagram: D([BC, Q1, Q2, Q3]),
      takeaway: "**자연**은 물건 더미인가 **생성의 질서**인가",
      narration: "셋째는 자연을 정신과 무관한 물건 더미로 둘지, 활동과 생성의 질서를 가진 것으로 볼지다.",
      mentions: ["자연", "생성의 질서"] },
    { label: "인정", title: "자기 확신만으로 충분한가", subtitle: "넷째 물음",
      diagram: D([BC, Q1, Q2, Q3, Q4]),
      takeaway: "**상호 인정**은 ‘나는 자유롭다’만으로 되는지 묻는다",
      narration: "주장 한 줄인 나는 자유롭다는 확신만으로 자유가 성립할까? 상호 인정 논의는 상대의 자유를 받아들이고 행동 범위를 조정해야 한다고 본다.",
      mentions: ["상호 인정", "나는 자유롭다", "주장 한 줄"] },
  ],
};

/* 4절 */
const KANT = N("kant", "칸트", "남긴 문제", 1, 0);
const FICH = N("fich", "피히테", "자아의 활동", 1, 1);
const SCHE = N("sche", "셸링", "자연도 문제", 0, 1);
const HEGE = N("hege", "헤겔", "모순과 수정", 0, 2);
const AGE = N("age", "시대 배경", "혁명·전쟁", 1, 2, "store");
const WC = CLAIM("자유는 어디에?");
export const PH_GID_WORLD: ShortExplainerSpec = {
  id: "ph-gid-world",
  tag: "4절 논쟁의 지도",
  question: "한 줄의 발전일까?",
  scenes: [
    { label: "출발", title: "남긴 문제와 자아의 활동", subtitle: "칸트와 피히테",
      diagram: D([WC, KANT, FICH]),
      takeaway: "**칸트**가 **남긴 문제** 뒤에 **피히테**가 온다",
      narration: "칸트는 인식 형식과 범주를 말하면서 사물 자체와 자유라는 문제를 남겼다. 피히테는 자아의 활동에서 체계를 시작했다.",
      mentions: ["칸트", "남긴 문제", "피히테", "자아의 활동"] },
    { label: "자연", title: "자연을 재료로만 두지 않았다", subtitle: "셸링",
      diagram: D([WC, KANT, FICH, SCHE]),
      takeaway: "**셸링**에게는 **자연도 문제**였다",
      narration: "셸링은 자연을 수동적 재료로만 두지 않았다. 자연도 문제였다는 뜻이다.",
      mentions: ["셸링", "자연도 문제"] },
    { label: "헤겔", title: "모순이 드러나고 고쳐지는 과정", subtitle: "개념·사회·역사",
      diagram: D([WC, KANT, FICH, SCHE, HEGE]),
      takeaway: "**헤겔**은 **모순과 수정**의 과정을 다뤘다",
      narration: "헤겔은 개념·사회·역사의 변화가 내부 모순을 드러내고 고치는 과정을 다뤘다. 모순과 수정이 그 중심이다.",
      mentions: ["헤겔", "모순과 수정"] },
    { label: "배경", title: "한 팀이 아니라 서로 비판한 사람들", subtitle: "프랑스혁명과 나폴레옹 전쟁",
      diagram: D([WC, KANT, FICH, SCHE, HEGE, AGE]),
      takeaway: "**시대 배경**은 자유를 제도에서도 묻게 했다",
      narration: "이들은 서로의 출발점을 비판했다. 혁명·전쟁과 대학·국가 제도의 변화라는 시대 배경이 자유를 의지와 제도 양쪽에서 묻게 했다.",
      mentions: ["시대 배경", "혁명·전쟁"] },
  ],
};

/* 5절 */
const BOX = N("box", "머릿속 영상", "담는 상자", 1, 0, "muted");
const ACT = N("act", "정신의 활동", "판단·수정", 1, 1);
const SOC = N("soc", "사회 형식", "법·가족·국가", 0, 1);
const OUT = N("out", "바깥 세계", "없다는 뜻?", 0, 2, "warn");
const DC = CLAIM("모두 생각이다");
export const PH_GID_NEED: ShortExplainerSpec = {
  id: "ph-gid-need",
  tag: "5절 줄여 읽기",
  question: "세상은 생각뿐일까?",
  scenes: [
    { label: "줄임", title: "영상 상자가 아니라 활동", subtitle: "흔한 오해와 정정",
      diagram: D([DC, BOX, ACT]),
      takeaway: "**정신의 활동**은 **담는 상자**가 아니다",
      narration: "주장 한 줄 ‘모두 생각이다’를 들으면 머릿속 영상을 담는 상자를 떠올리기 쉽다. 여기서 정신의 활동은 판단하고 행동하며 스스로를 고치는 일이다.",
      mentions: ["머릿속 영상", "담는 상자", "모두 생각이다", "정신의 활동"] },
    { label: "제도", title: "사회 형식도 분석 대상", subtitle: "헤겔",
      diagram: D([DC, BOX, ACT, SOC]),
      takeaway: "**사회 형식**은 자유를 돕기도 막기도 한다",
      narration: "헤겔에게는 법·가족·시민사회·국가 같은 사회 형식도 자유를 가능하게 하거나 가로막는 분석 대상이다.",
      mentions: ["사회 형식"] },
    { label: "경계", title: "바깥 세계를 지우는 말이 아니다", subtitle: "저자마다 따로 확인",
      diagram: D([DC, BOX, ACT, SOC, OUT]),
      takeaway: "**바깥 세계**가 없다는 주장으로 옮기면 안 된다",
      narration: "현실이 정신과 관련 있다는 말을 바깥 세계가 없다는 뜻으로 곧장 읽지 않는다. 객관성과 자연의 독립성은 저자마다 확인한다.",
      mentions: ["바깥 세계"] },
  ],
};

/* 6절 */
const T1 = N("t1", "초월론적 조건", "경험의 전제", 1, 0);
const T2 = N("t2", "자기 활동", "이유를 세움", 1, 1);
const T3 = N("t3", "상호 인정", "서로를 주체로", 0, 1);
const T4 = N("t4", "이의와 수정", "최소 조건", 0, 2, "store");
const NC = CLAIM("이름을 붙인다");
export const PH_GID_NAMES: ShortExplainerSpec = {
  id: "ph-gid-name",
  tag: "6절 세 이름",
  question: "각 이름이 맡는 일은?",
  scenes: [
    { label: "조건·활동", title: "경험의 전제와 이유를 세우는 나", subtitle: "두 이름",
      diagram: D([NC, T1, T2]),
      takeaway: "**초월론적 조건**과 **자기 활동**은 하는 일이 다르다",
      narration: "초월론적 조건은 대상을 경험하려면 갖춰져야 하는 경험의 전제다. 자기 활동은 이유를 세움으로써 스스로를 규정하는 행위자를 본다.",
      mentions: ["초월론적 조건", "경험의 전제", "자기 활동", "이유를 세움"] },
    { label: "인정", title: "타인도 이유와 권리를 가진다", subtitle: "서로를 주체로",
      diagram: D([NC, T1, T2, T3]),
      takeaway: "**상호 인정**은 **서로를 주체로** 받아들인다",
      narration: "상호 인정은 나만 자유롭다는 선언을 넘어 타인도 주체임을 서로를 주체로 받아들이는 관계다.",
      mentions: ["상호 인정", "서로를 주체로"] },
    { label: "최소", title: "책상 규칙에서 인정의 조건", subtitle: "말하고 고칠 자격",
      diagram: D([NC, T1, T2, T3, T4]),
      takeaway: "**이의와 수정** 자격이 인정의 **최소 조건**이다",
      narration: "책상 규칙에서는 상대가 이의를 말하고 함께 고칠 자격, 곧 이의와 수정이 최소 조건이 된다.",
      mentions: ["이의와 수정", "최소 조건"] },
  ],
};

/* 7절 */
const M1 = N("m1", "자기 필요", "규칙이 됨", 1, 0);
const M2 = N("m2", "이의 제기", "60:0 불가", 1, 1, "warn");
const M3 = N("m3", "시간표", "이의 절차", 0, 1, "store");
const M4 = N("m4", "재검토", "치우쳤는지", 0, 2);
const M5 = N("m5", "제도", "접근·보호", 1, 2);
const MC = CLAIM("먼저면 내 60분");
export const PH_GID_MECHANISM: ShortExplainerSpec = {
  id: "ph-gid-mech",
  tag: "7절 한 바퀴",
  question: "충돌 뒤에 무엇이 오나?",
  scenes: [
    { label: "충돌", title: "필요를 내세우면 이의가 온다", subtitle: "첫 주장 (가정)",
      diagram: D([MC, M1, M2]),
      takeaway: "**자기 필요**에 **이의 제기**가 따른다",
      narration: "주장 한 줄이 자기 필요를 두고 ‘규칙이 됨’을 내세우면, 나는 같은 자격의 이의 제기로 ‘60:0 불가’를 드러낸다.",
      mentions: ["자기 필요", "규칙이 됨", "이의 제기", "60:0 불가"] },
    { label: "수정", title: "시간표를 만들고 다시 본다", subtitle: "규칙 고치기",
      diagram: D([MC, M1, M2, M3, M4]),
      takeaway: "**시간표**를 만들고 **재검토**한다",
      narration: "둘은 시간표와 이의 절차를 만든 뒤, 여러 번 써 보고 한 사람만 유리해졌는지 재검토한다.",
      mentions: ["시간표", "이의 절차", "재검토"] },
    { label: "제도", title: "말할 자격만으로는 모자란다", subtitle: "힘의 차이",
      diagram: D([MC, M1, M2, M3, M4, M5]),
      takeaway: "힘의 차이가 크면 **제도**가 함께 있어야 한다",
      narration: "충돌이 늘 좋은 결과를 낳지는 않는다. 힘의 차이가 크면 말조차 못 할 수 있어 접근·보호와 규칙을 바꿀 제도가 필요하다.",
      mentions: ["제도", "접근·보호"] },
  ],
};

/* 8절 */
const S1 = N("s1", "SEP 관념론", "학술 개관", 1, 0, "store");
const S2 = N("s2", "자기의식", "활동과 연결", 1, 1);
const S3 = N("s3", "버클리", "비물질론", 0, 1, "muted");
const S4 = N("s4", "읽을 범위", "저자마다 따로", 0, 2, "warn");
const SC = CLAIM("정신은 활동");
export const PH_GID_SOURCE: ShortExplainerSpec = {
  id: "ph-gid-src",
  tag: "8절 SEP 개관",
  question: "버클리와 같을까?",
  scenes: [
    { label: "개관", title: "Stanford 철학백과의 설명", subtitle: "실재와 활동",
      diagram: D([SC, S1, S2]),
      takeaway: "**SEP 관념론** 개관은 실재를 **활동과 연결**한다",
      narration: "SEP 관념론 개관은 후기 칸트 독일 관념론이 실재를 자기의식에서 두드러지는 활동과 연결했다고 설명한다.",
      mentions: ["SEP 관념론", "자기의식", "활동과 연결"] },
    { label: "구분", title: "버클리의 비물질론과 다르다", subtitle: "관념을 담는 정신",
      diagram: D([SC, S1, S2, S3]),
      takeaway: "**버클리**의 **비물질론**과는 구분된다",
      narration: "버클리의 비물질론은 관념을 담는 정신을 이미 가정한다. 이 흐름은 그것과 구분된다.",
      mentions: ["버클리", "비물질론"] },
    { label: "범위", title: "체계가 같다는 말은 아니다", subtitle: "입구만 제공",
      diagram: D([SC, S1, S2, S3, S4]),
      takeaway: "**읽을 범위**는 **저자마다 따로**다",
      narration: "읽을 범위는 저자마다 따로다. 피히테·셸링·헤겔의 체계가 같다는 뜻이 아니고, 여기서는 활동과 인정의 입구만 연다.",
      mentions: ["읽을 범위", "저자마다 따로"] },
  ],
};

/* 9절 */
const P1 = N("p1", "다른 주체", "자유의 표현", 1, 0);
const P2 = N("p2", "내 행동", "자유로 파악", 1, 1);
const P3 = N("p3", "자유의 영역", "상대에게도", 0, 1);
const P4 = N("p4", "상호 조건", "상대 응답", 0, 2, "store");
const P5 = N("p5", "자원·법·폭력", "따로 분석", 1, 2, "warn");
const PC = CLAIM("나는 자유롭다");
export const PH_GID_COMPARE: ShortExplainerSpec = {
  id: "ph-gid-cmp",
  tag: "9절 부름과 응답",
  question: "혼자서도 자유일까?",
  scenes: [
    { label: "이해", title: "상대의 말을 의지의 표현으로 본다", subtitle: "SEP 인정 개관 · 피히테",
      diagram: D([PC, P1, P2]),
      takeaway: "**다른 주체**를 이해할 때 **내 행동**도 자유로 보인다",
      narration: "다른 주체의 말과 행동을 자유로운 의지의 표현으로 이해할 때 내 행동도 자유로 파악할 수 있다고 SEP는 설명한다.",
      mentions: ["다른 주체", "내 행동", "자유로 파악"] },
    { label: "허용", title: "상대에게도 같은 영역을", subtitle: "상호 조건",
      diagram: D([PC, P1, P2, P3, P4]),
      takeaway: "**상호 조건**은 상대의 응답까지 있어야 성립한다",
      narration: "상대에게도 같은 자유의 영역을 허용하라는 요구가 생긴다. 이는 상대도 제한을 받아들여 응답해야 성립하는 상호 조건이고, SEP는 다월의 비판도 함께 소개한다.",
      mentions: ["자유의 영역", "상호 조건"] },
    { label: "한계", title: "인정 하나로 다 설명할 수 없다", subtitle: "따로 분석할 것",
      diagram: D([PC, P1, P2, P3, P4, P5]),
      takeaway: "**자원·법·폭력**은 **따로 분석**해야 한다",
      narration: "헤겔 뒤의 인정 이론은 노동·권리·사랑·존중으로 넓혔다. 그래도 자원·법·폭력과 식민 지배는 따로 분석해야 한다.",
      mentions: ["자원·법·폭력", "따로 분석"] },
  ],
};

/* 10절 */
const L1 = N("l1", "자유의 전개", "제도 속에서", 1, 0);
const L2 = N("l2", "지역 서열화", "유럽이 위", 1, 1, "warn");
const L3 = N("l3", "후대 비판", "식민·인종", 0, 1);
const L4 = N("l4", "세 칸 공식", "억지 대입 금지", 0, 2, "muted");
const L5 = N("l5", "후대 계승", "취함과 거부", 1, 2);
const LC = CLAIM("유럽이 완성");
export const PH_GID_LIMITS: ShortExplainerSpec = {
  id: "ph-gid-lim",
  tag: "10절 목적론의 경계",
  question: "역사는 완성된 걸까?",
  scenes: [
    { label: "양면", title: "강한 질문과 지역 서열", subtitle: "헤겔의 역사 철학",
      diagram: D([LC, L1, L2]),
      takeaway: "**자유의 전개** 서술에 **지역 서열화**가 있다",
      narration: "헤겔의 역사 철학은 자유의 전개가 제도 속에서 일어난다는 강한 질문을 남겼지만, 지역 서열화와 유럽을 높은 자리에 놓는 서술도 담았다.",
      mentions: ["자유의 전개", "지역 서열화"] },
    { label: "비판", title: "배제를 비판 대상에 넣는다", subtitle: "후대 연구",
      diagram: D([LC, L1, L2, L3]),
      takeaway: "**후대 비판**은 식민·인종의 문제를 묻는다",
      narration: "후대 비판은 식민주의·인종화·성별화된 시민권을 체계의 바깥이 아니라 비판 대상에 넣는다.",
      mentions: ["후대 비판"] },
    { label: "읽기", title: "공식을 대입하지 않고 따로 추적한다", subtitle: "논증과 후대",
      diagram: D([LC, L1, L2, L3, L4, L5]),
      takeaway: "**세 칸 공식**을 모든 문장에 대입하지 않는다",
      narration: "‘정립·반정립·종합’ 세 칸 공식을 억지 대입하지 않고, 후대 계승에서 무엇을 취하고 거부했는지 따로 추적한다.",
      mentions: ["세 칸 공식", "억지 대입", "후대 계승"] },
  ],
};
