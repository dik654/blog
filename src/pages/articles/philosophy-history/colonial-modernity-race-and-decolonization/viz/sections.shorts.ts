/**
 * 절 머리 작은 흐름 그림(colonial-modernity). 7절은 기존 SelectionLoopViz가 절 머리를 맡는다.
 * 100명·40명은 본문의 설명용 가정이다. 선은 따져 보는 순서일 뿐 인과나 결론이 아니다.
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
  id: "ph-col-overview",
  tag: "같은 시험",
  question: "점수가 같으면 공평?",
  scenes: steps(
    [N("a", "심사 100명", "설명용 가정", 0, 0, "accent"), N("b", "같은 점수", "같은 시험", 1, 0), N("c", "40명", "준비 기회 다름", 1, 1), N("d", "평가자", "부족으로 읽음?", 0, 1)],
    [
      { label: "점수", title: "먼저 같은 점수로 본다", subtitle: "(가정) 지원서 100장", takeaway: "**심사 100명**을 **같은 점수**로 심사한다.", narration: "심사 100명을 같은 점수로 심사하는 학교를 가정한다.", mentions: ["심사 100명", "같은 점수"] },
      { label: "조건", title: "40명의 준비는 달랐다", subtitle: "분리된 학교·언어 차별", takeaway: "**40명**은 같은 준비 기회를 얻지 못했다.", narration: "40명은 분리된 학교, 언어 차별, 낮은 교육 투자 때문에 같은 준비 기회를 얻지 못했다고 놓는다.", mentions: ["40명"] },
      { label: "읽기", title: "조건이 능력으로 읽힌다면", subtitle: "뒤부아와 파농의 물음", takeaway: "**평가자**는 조건을 부족으로 읽을 수 있다.", narration: "평가자가 그 조건을 능력 부족으로 읽을 수 있어, 누구의 경험이 기준이 됐는지 묻는다.", mentions: ["평가자"] },
    ],
  ),
};

export const BLACK_BOX_SHORT: ShortExplainerSpec = {
  id: "ph-col-blackbox",
  tag: "네 자리",
  question: "편견 하나의 문제일까?",
  scenes: steps(
    [N("a", "제도", "자원과 경로", 0, 0, "accent"), N("b", "타인의 시선", "정상·유능", 1, 0), N("c", "자기 이해", "행동과 목표", 1, 1), N("d", "집단 행동", "조직·투쟁", 0, 1)],
    [
      { label: "시선", title: "제도와 시선을 나눈다", subtitle: "법·학교·주거·노동시장", takeaway: "**제도**와 **타인의 시선**은 다른 자리다.", narration: "제도는 자원과 이동 경로를 다르게 만들고 타인의 시선은 누구를 정상과 유능으로 볼지 정한다.", mentions: ["제도", "타인의 시선"] },
      { label: "이해", title: "시선을 예상하며 산다", subtitle: "자기 검열의 가능성", takeaway: "**자기 이해**와 행동 목표가 바뀔 수 있다.", narration: "사람은 그 시선을 예상하며 자기 이해와 행동 목표를 바꿀 수 있다.", mentions: ["자기 이해"] },
      { label: "행동", title: "받기만 하지 않는다", subtitle: "연구·문화·조직", takeaway: "**집단 행동**은 제도를 바꾸려 한다.", narration: "억압받는 사람은 모순을 읽고 집단 행동으로 자기 이해와 제도를 바꾸려 한다.", mentions: ["집단 행동"] },
    ],
  ),
};

export const CASE_SHORT: ShortExplainerSpec = {
  id: "ph-col-case",
  tag: "40명의 조건",
  question: "같은 규칙이면 끝?",
  scenes: steps(
    [N("a", "합격선 1개", "100명에 동일", 0, 0, "accent"), N("b", "40명", "투자·언어 차별", 1, 0), N("c", "평가 언어", "같지 않았다", 1, 1), N("d", "따로 확인", "개인·집단·기준", 0, 1)],
    [
      { label: "규칙", title: "규칙은 하나다", subtitle: "(가정) 100명, 같은 시험", takeaway: "**합격선 1개**를 100명에게 댄다.", narration: "합격선 1개만 보면 100명에게 같은 규칙을 적용했고, 그중 40명의 조건은 드러나지 않는다.", mentions: ["합격선 1개", "40명"] },
      { label: "자원", title: "출발 조건은 달랐다", subtitle: "준비 자원과 언어", takeaway: "**평가 언어**와 준비 자원은 같지 않았다.", narration: "40명이 낮은 교육 투자와 언어 차별을 겪었다면 준비 자원과 평가 언어는 같지 않았다.", mentions: ["40명", "평가 언어"] },
      { label: "확인", title: "결과를 미리 정하지 않는다", subtitle: "자료를 나눠 본다", takeaway: "**따로 확인**할 것: 점수·제도·기준.", narration: "40명을 하나의 경험으로 묶지 않고 개인 점수와 선택, 제도 조건, 기준의 타당성을 따로 확인한다.", mentions: ["40명", "따로 확인"] },
    ],
  ),
};

export const PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-col-picture",
  tag: "두 현장",
  question: "자유 선언이면 충분?",
  scenes: steps(
    [N("a", "자유 선언", "법적 지위", 0, 0, "accent"), N("b", "뒤부아", "노예제 이후", 1, 0), N("c", "파농", "식민 체제", 1, 1), N("d", "보는 범주", "자신과 타인", 0, 1)],
    [
      { label: "미국", title: "선언 뒤에도 남은 것", subtitle: "분리·폭력·정치적 박탈", takeaway: "**자유 선언**만으로 삶을 재기 어렵다.", narration: "뒤부아는 노예제 이후에도 분리와 폭력이 삶과 자기 인식을 만드는 현실을 분석해, 자유 선언과 실제 조건의 간격을 보였다.", mentions: ["자유 선언", "뒤부아"] },
      { label: "식민", title: "몸과 언어를 잇는다", subtitle: "프랑스 식민 체제와 알제리", takeaway: "**파농**은 몸·언어·정신의학·폭력을 잇는다.", narration: "파농은 식민 체제와 알제리 해방 투쟁 속에서 인종화된 몸과 언어, 정신의학과 폭력을 연결했다.", mentions: ["파농"] },
      { label: "범주", title: "영토만의 지배가 아니다", subtitle: "철학의 대상이 바뀐다", takeaway: "지배는 **보는 범주**까지 만든다.", narration: "식민 지배는 영토 통치에 그치지 않고 사람이 자신과 타인을 보는 범주를 만든다.", mentions: ["보는 범주"] },
    ],
  ),
};

export const NEED_SHORT: ShortExplainerSpec = {
  id: "ph-col-need",
  tag: "상처와 원인",
  question: "마음만 고치면 될까?",
  scenes: steps(
    [N("a", "갈라진 마음", "검열·불확실", 0, 0, "accent"), N("b", "개인 회복", "상담도 필요", 1, 0), N("c", "남은 제도", "분리·고용 차별", 1, 1), N("d", "행위자성", "저항·연대", 0, 1)],
    [
      { label: "회복", title: "상처는 돌봐야 한다", subtitle: "반복되는 평가의 예상", takeaway: "**갈라진 마음**에는 **개인 회복**이 필요하다.", narration: "지배 집단의 평가를 거듭 예상하면 갈라진 마음이 생길 수 있고 개인 회복이 필요하다.", mentions: ["갈라진 마음", "개인 회복"] },
      { label: "원인", title: "원인은 그대로일 수 있다", subtitle: "학교·고용·국가 폭력", takeaway: "**남은 제도**는 계속 작동한다.", narration: "학교 분리와 고용 차별, 국가 폭력이라는 남은 제도가 있으면 원인은 계속 작동한다.", mentions: ["남은 제도"] },
      { label: "행위", title: "구조가 다는 아니다", subtitle: "제약과 함께 본다", takeaway: "**행위자성**도 같은 시간줄에 둔다.", narration: "구조가 모두 결정한다고 하면 행위자성이 사라지므로 저항과 창조, 연대를 함께 본다.", mentions: ["행위자성"] },
    ],
  ),
};

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-col-names",
  tag: "세 이름",
  question: "층을 어떻게 나눌까?",
  scenes: steps(
    [N("a", "100명 사례", "같은 장면", 0, 0, "accent"), N("b", "이중의식", "두 시선의 긴장", 1, 0), N("c", "주체 형성", "지배 과정", 1, 1), N("d", "탈식민 실천", "집단의 변화", 0, 1)],
    [
      { label: "경험", title: "느낌의 층", subtitle: "뒤부아의 개념", takeaway: "**이중의식**은 두 시선을 함께 의식한다.", narration: "100명 사례에서 이중의식은 자기 경험과 지배 사회의 낮춰 보는 시선을 함께 의식하는 긴장이다.", mentions: ["100명 사례", "이중의식"] },
      { label: "과정", title: "권력의 층", subtitle: "언어·교육·법·폭력·욕망", takeaway: "**주체 형성**은 지배가 스며드는 과정이다.", narration: "식민 주체 형성은 지배가 피지배자를 열등한 타자로 만들고 자기 이해에 스며드는 과정이다.", mentions: ["주체 형성"] },
      { label: "변화", title: "바꾸는 행동의 층", subtitle: "국기 다음의 일", takeaway: "**탈식민 실천**은 위계를 바꾸려 한다.", narration: "탈식민 실천은 지식과 문화, 경제와 심리, 제도의 위계를 바꾸려는 행동이다.", mentions: ["탈식민 실천"] },
    ],
  ),
};

export const SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-col-source",
  tag: "SEP 읽기",
  question: "타고난 분열일까?",
  scenes: steps(
    [N("a", "이중의식", "내적 이중성", 0, 0, "accent"), N("b", "억압·평가", "백인 지배 사회", 1, 0), N("c", "사회적 조건", "생물학 아님", 1, 1), N("d", "세 자료", "역사·통계·해석", 0, 1)],
    [
      { label: "원인", title: "어디서 생기나", subtitle: "Stanford 철학백과의 설명", takeaway: "**이중의식**은 **억압·평가**에서 생긴다.", narration: "백과는 이중의식을 억압·평가 때문에 생기는 내적 이중성으로 설명한다.", mentions: ["이중의식", "억압·평가"] },
      { label: "조건", title: "타고난 심리가 아니다", subtitle: "역사·사회문화적 조건", takeaway: "**사회적 조건**이 만든 경험이다.", narration: "이중의식은 생물학적 인종의 고정된 심리가 아니라 역사적·사회적 조건에서 만들어진 경험이다.", mentions: ["사회적 조건", "이중의식"] },
      { label: "자료", title: "느낌만 적지 않았다", subtitle: "서로 대신하지 않는다", takeaway: "**세 자료**를 이어서 읽는다.", narration: "뒤부아는 세 자료를 함께 썼고, 사례에서도 증언과 집단 자료, 제도 기록을 연결한다.", mentions: ["세 자료"] },
    ],
  ),
};

export const COMPARISON_SHORT: ShortExplainerSpec = {
  id: "ph-col-compare",
  tag: "독립 뒤",
  question: "독립이면 끝날까?",
  scenes: steps(
    [N("a", "식민 폭력", "질서의 토대", 0, 0, "accent"), N("b", "정치 독립", "한 번의 사건", 1, 0), N("c", "남는 층", "언어·토지·권력", 1, 1), N("d", "폭력 미화", "구분할 주장", 0, 1)],
    [
      { label: "독립", title: "토대를 진단하다", subtitle: "SEP의 파농 설명", takeaway: "**식민 폭력**과 **정치 독립**을 함께 본다.", narration: "파농은 식민 폭력과 해방 투쟁, 정치 독립 뒤 통치의 위험을 함께 분석한다.", mentions: ["식민 폭력", "정치 독립"] },
      { label: "남음", title: "자동으로 바뀌지 않는다", subtitle: "교육 언어·국제 경제", takeaway: "**남는 층**은 사건 한 번으로 안 바뀐다.", narration: "교육 언어와 토지 소유, 국제 경제와 엘리트 권력이라는 남는 층은 저절로 바뀌지 않는다.", mentions: ["남는 층"] },
      { label: "구분", title: "진단과 미화는 다르다", subtitle: "섞지 말아야 할 두 주장", takeaway: "토대 진단은 **폭력 미화**가 아니다.", narration: "폭력이 식민 질서의 토대였다는 진단과 모든 폭력 미화는 구분해야 한다.", mentions: ["폭력 미화"] },
    ],
  ),
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-col-limits",
  tag: "두 사람의 범위",
  question: "한 목소리일까?",
  scenes: steps(
    [N("a", "뒤부아", "미국", 0, 0, "accent"), N("b", "파농", "카리브·알제리", 1, 0), N("c", "생애의 변화", "사상도 변함", 1, 1), N("d", "다른 경로", "여성·원주민 등", 0, 1)],
    [
      { label: "지역", title: "두 현장은 다르다", subtitle: "법·언어·계급·정치 조직", takeaway: "**뒤부아**와 **파농**의 조건은 다르다.", narration: "뒤부아의 미국과 파농의 카리브·프랑스·알제리는 법과 언어, 계급과 정치 조직이 달랐다.", mentions: ["뒤부아", "파농"] },
      { label: "시간", title: "사상도 움직였다", subtitle: "자동 설명은 없다", takeaway: "**생애의 변화**까지 넣어 읽는다.", narration: "두 사람의 사상은 생애의 변화를 겪었고, 두 개념이 모든 경험을 자동으로 설명하지는 않는다.", mentions: ["생애의 변화"] },
      { label: "경로", title: "이 글 밖의 길", subtitle: "각 지역의 반식민 사상", takeaway: "**다른 경로**가 따로 필요하다.", narration: "여성주의, 원주민 철학, 라틴아메리카 해방철학, 아시아·아프리카의 반식민 사상은 다른 경로가 필요하다.", mentions: ["다른 경로"] },
    ],
  ),
};
