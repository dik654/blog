/**
 * 절 머리 작은 흐름 그림(feminist-philosophy). 3절은 기존 PromotionGapViz가 절 머리를 맡는다.
 * 승진 숫자는 본문의 설명용 가정이다. 선은 따져 보는 순서일 뿐 인과나 결론이 아니다.
 */
import type { ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 상자 자리는 고정하고 아직 보지 않은 상자는 흐리게 둔다. 장면마다 하나를 켜고 직전 상자에서 요청 점을 보낸다. */
function steps(nodes: readonly ShortNode[], words: readonly Omit<ShortScene, "diagram">[]): ShortScene[] {
  return words.map((word, i) => {
    const shown = nodes.map((node, n) => (n > i + 1 ? { ...node, tone: "muted" as const } : node));
    const last = shown[i + 1];
    const prev = shown[i];
    return {
      ...word,
      diagram: {
        nodes: shown,
        edges: [{ from: prev.id, to: last.id, dashed: true, dir: "none" }],
        pulses: [{ from: prev.id, to: last.id, kind: "request" }],
        highlight: [last.id],
      },
    };
  });
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-fem-overview",
  tag: "승진 장부",
  question: "두 승진율로 충분할까?",
  scenes: steps(
    [N("a", "심사 100명", "설명용 가정", 0, 0, "accent"), N("b", "여성 20%", "40명 중 8명", 1, 0), N("c", "남성 30%", "60명 중 18명", 1, 1), N("d", "빠진 조건", "배치·돌봄", 0, 1)],
    [
      { label: "여성", title: "여성은 40명 중 8명", subtitle: "(가정) 설명용 장부", takeaway: "**심사 100명** 가운데 **여성 20%**를 먼저 적는다.", narration: "심사 100명 중 여성은 40명이고 8명이 승진해 여성 20%다.", mentions: ["심사 100명", "여성 20%"] },
      { label: "남성", title: "남성은 60명 중 18명", subtitle: "(가정) 10%포인트 차이", takeaway: "**남성 30%**와의 차이는 원인이 아직 아니다.", narration: "남성 30%를 옆에 놓으면 차이는 보이지만 왜 생겼는지는 보이지 않는다.", mentions: ["남성 30%"] },
      { label: "조건", title: "평균에 없는 것을 묻는다", subtitle: "부서·인종·장애·돌봄 시간", takeaway: "**빠진 조건**까지 봐야 원인을 좁힐 수 있다.", narration: "부서 배치와 돌봄 시간 같은 빠진 조건에 인종과 장애를 더해 살핀다.", mentions: ["빠진 조건"] },
    ],
  ),
};

export const BLACK_BOX_SHORT: ShortExplainerSpec = {
  id: "ph-fem-blackbox",
  tag: "결과의 뒤",
  question: "결과는 어떻게 생겼나?",
  scenes: steps(
    [N("a", "규칙", "평가·결정권", 0, 0, "accent"), N("b", "사회적 위치", "위험과 정보", 1, 0), N("c", "돌봄 노동", "성과표 밖", 1, 1), N("d", "교차 권력", "단순 합 아님", 0, 1)],
    [
      { label: "위치", title: "같은 사무실, 다른 경험", subtitle: "규칙과 사회적 위치", takeaway: "**규칙**이 같아도 **사회적 위치**는 다르다.", narration: "평가 항목과 결정 권한은 규칙이 정하지만 어떤 위험과 정보를 겪는지는 사회적 위치에 따라 달라진다.", mentions: ["규칙", "사회적 위치"] },
      { label: "돌봄", title: "성과표에 없는 일", subtitle: "감정 노동 포함", takeaway: "**돌봄 노동**은 경력 공백의 비용이 될 수 있다.", narration: "조직을 떠받치는 돌봄 노동과 감정 노동이 맡은 사람에게 경력 공백의 비용으로 돌아올 수 있다.", mentions: ["돌봄 노동"] },
      { label: "교차", title: "두 분류가 만나는 자리", subtitle: "흑인 여성의 사례", takeaway: "**교차 권력**은 점수를 더한 값이 아니다.", narration: "교차 권력은 어느 한 집단의 대표 사례에도 맞지 않는 사람이 법과 통계에서 사라지는 구조를 본다.", mentions: ["교차 권력"] },
    ],
  ),
};

export const PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-fem-picture",
  tag: "물음의 확장",
  question: "한 줄의 역사일까?",
  scenes: steps(
    [N("a", "권리 비판", "참정권", 0, 0, "accent"), N("b", "보부아르", "사회적 형성", 1, 0), N("c", "해방 운동", "몸·노동·가족", 1, 1), N("d", "흑인·유색인", "분리를 비판", 0, 1)],
    [
      { label: "형성", title: "권리에서 만들어짐으로", subtitle: "서로 다른 조건", takeaway: "**권리 비판**과 **보부아르**는 조건이 다르다.", narration: "울스턴크래프트와 참정권의 권리 비판, 여성이 사회적으로 만들어진다고 본 보부아르는 서로 다른 조건에서 나왔다.", mentions: ["권리 비판", "보부아르"] },
      { label: "운동", title: "몸과 노동과 가족", subtitle: "1960~70년대", takeaway: "**해방 운동**에서 새 물음이 나왔다.", narration: "1960~70년대 해방 운동은 몸과 노동, 가족의 질문을 내놓았다.", mentions: ["해방 운동"] },
      { label: "비판", title: "인종과 성별을 떼지 말라", subtitle: "오래전부터의 비판", takeaway: "**흑인·유색인** 여성은 분리 분석을 비판했다.", narration: "흑인·유색인 여성의 사상과 활동은 인종과 성별을 떼어 보는 분석을 오래전부터 비판했다.", mentions: ["흑인·유색인"] },
    ],
  ),
};

export const NEED_SHORT: ShortExplainerSpec = {
  id: "ph-fem-need",
  tag: "관점과 검증",
  question: "당사자면 참일까?",
  scenes: steps(
    [N("a", "당사자 경험", "먼저 알아챔", 0, 0, "accent"), N("b", "새 질문", "사각지대", 1, 0), N("c", "자동 진리", "아니다", 1, 1), N("d", "공개 비판", "자료로 검토", 0, 1)],
    [
      { label: "발견", title: "먼저 보이는 것이 있다", subtitle: "비공식 업무와 차별", takeaway: "**당사자 경험**이 **새 질문**을 연다.", narration: "당사자 경험은 경영진이 못 본 비공식 업무와 차별을 먼저 잡아내 새 질문을 만든다.", mentions: ["당사자 경험", "새 질문"] },
      { label: "경계", title: "겪었다고 다 참은 아니다", subtitle: "편견·내부 차이·증거 충돌", takeaway: "**자동 진리**는 따라오지 않는다.", narration: "억압의 경험이 자동 진리를 주지는 않으며 내면화된 편견도 살펴야 한다.", mentions: ["자동 진리"] },
      { label: "절차", title: "출발점에서 검증으로", subtitle: "공개된 비판과 자료", takeaway: "**공개 비판**과 자료로 지식을 다듬는다.", narration: "관점의 차이를 출발점으로 두고 공개 비판과 자료를 거쳐 지식을 강하게 만든다.", mentions: ["공개 비판"] },
    ],
  ),
};

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-fem-names",
  tag: "세 도구",
  question: "무엇을 나눠 물을까?",
  scenes: steps(
    [N("a", "승진 장부", "같은 사례", 0, 0, "accent"), N("b", "입장 인식론", "누가 아는가", 1, 0), N("c", "돌봄 윤리", "무엇이 유지", 1, 1), N("d", "교차성", "어떻게 겹치나", 0, 1)],
    [
      { label: "입장", title: "누가 무엇을 보는가", subtitle: "위치와 사각지대", takeaway: "**입장 인식론**은 아는 사람의 위치를 묻는다.", narration: "승진 장부에 입장 인식론을 대면 누구의 위치에서 어떤 문제가 보이는지 묻게 된다.", mentions: ["승진 장부", "입장 인식론"] },
      { label: "돌봄", title: "관계를 유지하는 일", subtitle: "의존과 구체적 필요", takeaway: "**돌봄 윤리**는 응답하는 일을 중심에 둔다.", narration: "돌봄 윤리는 의존과 관계, 구체적 필요에 응답하는 일을 도덕의 중심 문제로 본다.", mentions: ["돌봄 윤리"] },
      { label: "교차", title: "서로를 바꾸는 권력", subtitle: "인종·성별·계급", takeaway: "**교차성**은 따로 더하지 않는다.", narration: "교차성은 권력 관계가 서로를 바꾸며 만드는 경험과 제도적 누락을 분석한다.", mentions: ["교차성"] },
    ],
  ),
};

export const MECHANISM_SHORT: ShortExplainerSpec = {
  id: "ph-fem-mechanism",
  tag: "조사 설계",
  question: "장부를 어떻게 다시 쓸까?",
  scenes: steps(
    [N("a", "후보 전 흐름", "채용·휴가", 0, 0, "accent"), N("b", "교차 집단", "결과·면담", 1, 0), N("c", "안 보인 노동", "누가 맡았나", 1, 1), N("d", "결정 권한", "기준·이의", 0, 1)],
    [
      { label: "집단", title: "후보 전부터 적는다", subtitle: "배치·평가 기회 포함", takeaway: "**후보 전 흐름**에서 **교차 집단**을 연다.", narration: "후보 전 흐름을 적은 뒤 교차 집단별로 결과와 인터뷰를 확인한다.", mentions: ["후보 전 흐름", "교차 집단"] },
      { label: "노동", title: "누가 떠맡았나", subtitle: "멘토링·감정 노동", takeaway: "**안 보인 노동**의 담당자를 확인한다.", narration: "성과표에 안 보인 노동인 멘토링과 감정 노동을 누가 맡았는지 본다.", mentions: ["안 보인 노동"] },
      { label: "권한", title: "누가 기준을 정했나", subtitle: "바꾼 뒤 다시 측정", takeaway: "**결정 권한**까지 바꾸고 다시 잰다.", narration: "평가 기준과 이의 절차를 정한 결정 권한을 살피고 시간 배분·보상·권한 구조를 바꾼 뒤 결과를 다시 잰다.", mentions: ["결정 권한"] },
    ],
  ),
};

export const SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-fem-source",
  tag: "개관의 범위",
  question: "여성을 더하면 끝일까?",
  scenes: steps(
    [N("a", "SEP 개관", "역사와 방법", 0, 0, "accent"), N("b", "기존 분야", "전제를 검사", 1, 0), N("c", "고유 주제", "함께 다룸", 1, 1), N("d", "내부 이견", "한 교리 아님", 0, 1)],
    [
      { label: "개입", title: "기존 분야의 전제를 묻다", subtitle: "윤리에서 언어철학까지", takeaway: "**SEP 개관**은 **기존 분야**의 개입도 다룬다.", narration: "SEP 개관은 기존 분야에서 어떤 관점이 보편이 됐는지 검사하는 개입을 다룬다.", mentions: ["SEP 개관", "기존 분야"] },
      { label: "주제", title: "고유한 주제도 있다", subtitle: "역사·방법·개입·주제", takeaway: "**고유 주제**가 함께 놓인다.", narration: "개관은 역사와 접근 방법, 개입에 더해 고유 주제를 함께 다룬다.", mentions: ["고유 주제"] },
      { label: "이견", title: "이름은 하나, 견해는 여럿", subtitle: "자유주의에서 장애 관점까지", takeaway: "**내부 이견**은 배제를 둘러싼 논쟁이다.", narration: "내부 이견은 합의된 하나의 교리가 없고 무엇이 배제됐는지를 두고 논쟁이 이어짐을 보여 준다.", mentions: ["내부 이견"] },
    ],
  ),
};

export const COMPARISON_SHORT: ShortExplainerSpec = {
  id: "ph-fem-compare",
  tag: "단일 축",
  question: "어느 칸이 빠졌을까?",
  scenes: steps(
    [N("a", "흑인 여성", "두 축의 교차", 0, 0, "accent"), N("b", "흑인 남성", "인종의 비교", 1, 0), N("c", "백인 여성", "성별의 비교", 1, 1), N("d", "사라진 차별", "두 비교 밖", 0, 1)],
    [
      { label: "인종", title: "인종 주장은 누구와 비교했나", subtitle: "단일 축 법", takeaway: "**흑인 여성**을 **흑인 남성**에 견주었다.", narration: "흑인 여성의 인종 차별 주장은 흑인 남성이 받은 대우에 견주어 판단됐다.", mentions: ["흑인 여성", "흑인 남성"] },
      { label: "성별", title: "성차별 주장은 누구와?", subtitle: "또 하나의 축", takeaway: "성별 주장의 기준은 **백인 여성**이었다.", narration: "성차별 주장은 백인 여성이 받은 대우에 견주어 판단됐다.", mentions: ["백인 여성"] },
      { label: "누락", title: "어디에도 맞지 않으면", subtitle: "교차성이 겨눈 문제", takeaway: "**사라진 차별**을 찾는 도구가 교차성이다.", narration: "두 비교 어디에도 맞지 않으면 사라진 차별이 생기고 교차성은 이를 비판하며 발전했다.", mentions: ["사라진 차별"] },
    ],
  ),
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-fem-limits",
  tag: "남는 경계",
  question: "어디까지 말할 수 있나?",
  scenes: steps(
    [N("a", "서구 연표", "참정권·대학", 0, 0, "accent"), N("b", "다른 운동", "뒤로 밀릴 위험", 1, 0), N("c", "100명 사례", "입구일 뿐", 1, 1), N("d", "실제 판정", "표본·서술", 0, 1)],
    [
      { label: "연표", title: "한 지역이 기준이 되면", subtitle: "식민지·원주민·아시아", takeaway: "**서구 연표**는 **다른 운동**을 뒤로 민다.", narration: "서구 연표를 중심에 두면 다른 운동이 뒤늦은 추가 항목이 될 수 있다.", mentions: ["서구 연표", "다른 운동"] },
      { label: "입구", title: "사례는 사람을 가두지 않는다", subtitle: "교차 분석의 시작", takeaway: "**100명 사례**는 분석의 입구다.", narration: "100명 사례는 개인을 범주 조합에 고정하지 않는다.", mentions: ["100명 사례"] },
      { label: "판정", title: "판정에 필요한 것", subtitle: "기록과 이의 절차", takeaway: "**실제 판정**에는 근거가 더 필요하다.", narration: "실제 판정에는 충분한 표본과 당사자의 서술, 비교할 업무 기록, 이의 절차가 있어야 한다.", mentions: ["실제 판정"] },
    ],
  ),
};
