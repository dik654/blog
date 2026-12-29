/**
 * 절 머리 작은 흐름 그림. 7절(mechanism)은 EvidencePathViz가 맡는다.
 * 주인공 "주장 한 줄"(C0·R0)에 그 절에서 따지는 주장을 쓴다. 수치는 본문의 설명용 가정이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [id: string, label: string, role: string, tone?: ShortTone];
type Step = Omit<ShortScene, "diagram"> & { claim: string; add: Box };

/** 상자 자리는 더하는 순서대로 뱀 모양으로 잇는다. 선은 살피는 순서일 뿐 원인이나 결론이 아니다. */
const SLOTS = [[0, 1], [1, 1], [1, 2], [0, 2]] as const;

function flow(steps: readonly Step[]): ShortScene[] {
  return steps.map(({ claim, add, ...scene }, index) => {
    const nodes: ShortNode[] = [{ id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" }];
    steps.slice(0, index + 1).forEach(({ add: [boxId, label, role, tone] }, i) => {
      const [col, row] = SLOTS[i];
      nodes.push({ id: boxId, label, role, x: C[col], y: R[row], tone: i === index ? "accent" : (tone ?? "base") });
    });
    const path = ["claim", ...steps.slice(0, index + 1).map((step) => step.add[0])];
    return {
      ...scene,
      diagram: {
        nodes,
        edges: path.slice(1).map((to, i) => ({ from: path[i], to, dashed: true, dir: "none" as const })),
        pulses: [{ from: path[index], to: add[0], kind: "request" }],
        highlight: [add[0]],
      },
    };
  });
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-pain-overview",
  tag: "첫 장면",
  question: "8점만 들으면 알까?",
  scenes: flow([
    { claim: "8점이면 아픈가", add: ["report", "환자 보고", "8 / 10"], label: "호소", title: "환자가 8점이라고 말한다", subtitle: "(가정) 진료실", takeaway: "**환자 보고**가 첫 자료다.", narration: "환자가 통증이 10점 만점에 8점이라고 말한다. 이 환자 보고가 판단의 첫 자료다.", mentions: ["환자 보고"] },
    { claim: "말만으로 되나", add: ["signs", "관찰 자료", "표정·맥박·영상"], label: "검사", title: "의료진은 다른 자료를 살핀다", subtitle: "표정·움직임·신경 신호", takeaway: "**관찰 자료**도 치료 판단에 필요하다.", narration: "의료진은 얼굴 표정과 움직임, 맥박, 영상과 신경 신호를 관찰 자료로 살핀다.", mentions: ["관찰 자료"] },
    { claim: "남의 마음은?", add: ["best", "마음 상태", "가장 잘 설명"], label: "판단", title: "직접 못 겪어도 판단은 한다", subtitle: "말·행동·몸을 묶는다", takeaway: "**마음 상태**는 겪지 않고도 판단해 본다.", narration: "관찰자는 그 느낌을 같은 방식으로 겪지 못한다. 그래도 말·행동·몸의 변화를 가장 잘 설명하는 마음 상태를 판단할 수 있다.", mentions: ["마음 상태"] },
  ]),
};

export const BLACK_BOX_SHORT: ShortExplainerSpec = {
  id: "ph-pain-windows",
  tag: "네 창",
  question: "네 자료는 같은가?",
  scenes: flow([
    { claim: "말이 곧 느낌?", add: ["feel", "아픈 느낌", "당사자에게"], label: "느낌", title: "느낌은 당사자에게 나타난다", subtitle: "첫째 창", takeaway: "**아픈 느낌**은 당사자에게 나타난다.", narration: "통증에는 당사자에게 이렇게 아프다고 나타나는 아픈 느낌이 있다.", mentions: ["아픈 느낌"] },
    { claim: "점수가 느낌?", add: ["report", "자기 보고", "말·점수"], label: "보고", title: "느낌은 말이나 점수가 된다", subtitle: "둘째 창", takeaway: "**자기 보고**는 느낌 그 자체는 아니다.", narration: "당사자는 느낌을 말이나 점수로 전한다. 그러나 자기 보고는 느낌과 같지 않고, 말하기 어려운 사람도 통증을 느낄 수 있다.", mentions: ["자기 보고"] },
    { claim: "평온하면 괜찮나", add: ["act", "회피 행동", "피함·찡그림"], label: "행동", title: "움직임을 피하고 얼굴을 찡그린다", subtitle: "셋째 창", takeaway: "**회피 행동**이 없어도 아플 수 있다.", narration: "움직임을 피하거나 얼굴을 찡그리는 회피 행동이 보인다. 통증을 숨기는 사람은 겉으로 평온할 수 있다.", mentions: ["회피 행동"] },
    { claim: "몸을 재면 끝?", add: ["body", "몸의 측정", "맥박·손상"], label: "측정", title: "몸의 변화를 잰다", subtitle: "넷째 창", takeaway: "**몸의 측정**도 다른 창의 빈틈이 있다.", narration: "관찰자는 맥박과 조직 손상, 신경 활동 같은 것을 몸의 측정으로 얻는다. 창마다 보이는 것과 놓치는 것이 다르다.", mentions: ["몸의 측정"] },
  ]),
};

export const CASE_SHORT: ShortExplainerSpec = {
  id: "ph-pain-case",
  tag: "진료표",
  question: "8점을 환산할 수 있나?",
  scenes: flow([
    { claim: "8점은 얼마?", add: ["report", "환자 보고", "8 / 10"], label: "보고", title: "보고는 8점이다", subtitle: "(가정) 한 진료표", takeaway: "**8 / 10**은 한 사람의 척도다.", narration: "환자 보고는 8 / 10이다. 이 숫자는 사람 사이 통증을 재는 절대 단위가 아니다.", mentions: ["8 / 10", "환자 보고"] },
    { claim: "맥박 20과 같나", add: ["pulse", "맥박", "+20회/분"], label: "맥박", title: "맥박은 분당 20회 높다", subtitle: "다른 단위", takeaway: "**맥박** 20을 통증 8로 바꿀 수 없다.", narration: "맥박은 평소보다 분당 20회 높다. 8이라는 느낌을 맥박 20으로 바꾸어 계산할 수는 없다.", mentions: ["맥박"] },
    { claim: "걷기로 잴까", add: ["walk", "걷기", "평소의 50%"], label: "걷기", title: "걷는 속도는 절반이 됐다", subtitle: "생활 기능", takeaway: "**걷기** 변화는 지지 자료다.", narration: "걷기 속도는 평소의 50%다. 통증 판단을 지지하지만 느낌의 세기는 아니다.", mentions: ["걷기"] },
    { claim: "손상이 작으면?", add: ["image", "영상", "작은 손상"], label: "영상", title: "손상이 작아도 통증은 남을 수 있다", subtitle: "어긋나는 자료", takeaway: "**영상**이 조용해도 곧 거짓은 아니다.", narration: "영상에는 작은 손상이 보인다. 만성 통증은 큰 손상이 보이지 않아도 이어질 수 있으니, 어긋나면 약물·두려움·과거 경험을 더 확인한다.", mentions: ["영상"] },
  ]),
};

export const PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-pain-two",
  tag: "두 접근",
  question: "누가 무엇을 아는가?",
  scenes: flow([
    { claim: "누가 더 잘 아나", add: ["self", "당사자", "질감·세기"], label: "당사자", title: "당사자는 바로 안다", subtitle: "위치·질감·세기", takeaway: "**당사자**도 원인까지 바로 알진 못한다.", narration: "당사자는 위치와 질감, 견디기 어려운 정도를 바로 안다. 원인 조직이나 신경 경로까지 느낌만으로 알지는 못한다.", mentions: ["당사자"] },
    { claim: "재면 다 아나", add: ["other", "관찰자", "원인·위험"], label: "관찰자", title: "관찰자는 원인과 위험을 잰다", subtitle: "겪지는 않는다", takeaway: "**관찰자**는 질감을 대신 겪지 않는다.", narration: "관찰자는 원인과 위험 신호를 측정할 수 있다. 느낌의 질감을 당사자 대신 경험하지는 않는다.", mentions: ["관찰자"] },
    { claim: "하나를 버릴까", add: ["both", "시간 변화", "둘을 함께 본다"], label: "함께", title: "지우지 않고 함께 본다", subtitle: "1인칭과 3인칭", takeaway: "**시간 변화** 속에서 두 자료를 견준다.", narration: "자기 보고를 중요한 증거로 대하고 관찰 자료로 다른 설명을 확인한다. 두 자료의 시간 변화를 함께 본다.", mentions: ["시간 변화"] },
  ]),
};

export const NEED_SHORT: ShortExplainerSpec = {
  id: "ph-pain-need",
  tag: "두 극단",
  question: "한쪽만 믿어도 될까?",
  scenes: flow([
    { claim: "행동이 전부?", add: ["open", "행동만 보면", "감춘 통증 놓침"], label: "행동만", title: "반응이 없으면 경험도 없을까", subtitle: "첫째 극단", takeaway: "**행동만 보면** 놓치는 사람이 있다.", narration: "행동만 보면 마비돼 반응하지 못하는 사람의 경험이나 감춘 통증을 놓칠 수 있다.", mentions: ["행동만 보면"] },
    { claim: "느낌이 전부?", add: ["private", "느낌만 보면", "연구가 어렵다"], label: "느낌만", title: "오직 사적인 것이라면", subtitle: "둘째 극단", takeaway: "**느낌만 보면** 반복된 관계를 못 따진다.", narration: "느낌만 보면 타인의 증언, 치료 효과, 뇌 손상과 경험 변화의 관계를 연구하기 어렵다.", mentions: ["느낌만 보면"] },
    { claim: "불확실하면 무시?", add: ["cost", "오류 비용", "증거를 더 결합"], label: "비용", title: "불확실성은 따질 이유다", subtitle: "돌봄의 의무", takeaway: "**오류 비용**을 따져 증거를 더 모은다.", narration: "완벽한 직접 접근이 없어도 돌볼 의무는 정한다. 증거의 신뢰도와 오류 비용을 따지고, 말하기 어려운 사람은 자료를 더 세심히 결합한다.", mentions: ["오류 비용"] },
  ]),
};

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-pain-names",
  tag: "세 이름",
  question: "무엇에 이름을 붙이나?",
  scenes: flow([
    { claim: "8점 안의 차이?", add: ["feel", "현상적 성격", "욱신·타는 듯"], label: "성격", title: "같은 8점도 질감은 다르다", subtitle: "첫째 이름", takeaway: "**현상적 성격**은 나타나는 방식이다.", narration: "현상적 성격은 욱신거림처럼 경험이 당사자에게 어떤 식으로 나타나는지를 가리킨다.", mentions: ["현상적 성격"] },
    { claim: "누가 본 증거?", add: ["proof", "1·3인칭 증거", "보고와 관찰"], label: "증거", title: "보고와 관찰은 증거의 자리다", subtitle: "둘째 이름", takeaway: "**1·3인칭 증거**는 서로 무효화하지 않는다.", narration: "자기 경험의 보고와 구분, 그리고 밖에서 보는 행동·몸·뇌 자료를 1·3인칭 증거로 나눈다.", mentions: ["1·3인칭 증거"] },
    { claim: "남은 어떻게?", add: ["infer", "다른 마음 추론", "가장 잘 설명"], label: "추론", title: "가장 잘 설명하는 경험을 고른다", subtitle: "셋째 이름", takeaway: "**다른 마음 추론**은 한 번의 유추로 끝나지 않는다.", narration: "다른 마음 추론에는 반복된 상호작용과 증언, 대안 설명의 비교가 들어간다.", mentions: ["다른 마음 추론"] },
  ]),
};

export const SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-pain-source",
  tag: "의식 연구",
  question: "말 못 하면 없는 걸까?",
  scenes: flow([
    { claim: "의식은 하나?", add: ["phen", "현상적 의식", "경험의 질감"], label: "질감", title: "경험의 질적인 면", subtitle: "첫째 뜻", takeaway: "**현상적 의식**은 질적인 면을 가리킨다.", narration: "의식 연구는 여러 뜻을 구분한다. 경험의 질적인 면은 현상적 의식이다.", mentions: ["현상적 의식"] },
    { claim: "쓸 수 있나?", add: ["access", "접근 의식", "추론·행동에 씀"], label: "접근", title: "정보를 쓸 수 있는 상태", subtitle: "블록, 1995년", takeaway: "**접근 의식**은 쓸 수 있음을 가리킨다.", narration: "정보를 추론과 행동에 쓸 수 있는 상태는 네드 블록이 1995년 논문에서 접근 의식이라 불렀다.", mentions: ["접근 의식"] },
    { claim: "분류면 끝?", add: ["gap", "남는 설명", "왜 그 느낌인가"], label: "한계", title: "분류가 설명의 끝은 아니다", subtitle: "신경 연구와 철학", takeaway: "**남는 설명**은 신경 활동 찾기와 다르다.", narration: "보고와 함께 나타나는 신경 활동을 찾아도, 왜 그 활동에 바로 그 느낌이 따르는지는 설명되지 않은 채 남는다.", mentions: ["남는 설명"] },
  ]),
};

export const COMPARISON_SHORT: ShortExplainerSpec = {
  id: "ph-pain-ways",
  tag: "세 방법",
  question: "남의 통증을 아는 길은?",
  scenes: flow([
    { claim: "남도 아플까", add: ["like", "유추", "내 경험에서"], label: "유추", title: "나도 그랬으니 그럴 수 있다", subtitle: "첫째 방법", takeaway: "**유추**만으로는 다른 표현을 놓친다.", narration: "유추는 내가 손상과 비슷한 행동에서 통증을 겪었으니 타인도 그럴 수 있다고 본다.", mentions: ["유추"] },
    { claim: "더 나은 설명?", add: ["best", "최선의 설명", "경쟁 설명 비교"], label: "설명", title: "여러 자료를 가장 잘 설명하는 것", subtitle: "둘째 방법", takeaway: "**최선의 설명**은 다른 설명과 겨룬다.", narration: "최선의 설명은 말·회피 행동·생리 변화가 통증 하나로 가장 잘 설명되는지 비교한다.", mentions: ["최선의 설명"] },
    { claim: "말을 믿을까", add: ["tell", "증언", "당사자의 말"], label: "증언", title: "말할 권한을 근거로 삼는다", subtitle: "셋째 방법", takeaway: "**증언**만으로는 원인을 찾기 어렵다.", narration: "증언은 타인이 자기 경험을 말할 권한을 중요한 근거로 인정한다.", mentions: ["증언"] },
  ]),
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-pain-limits",
  tag: "남는 물음",
  question: "상관관계면 설명 끝?",
  scenes: flow([
    { claim: "뇌 신호=통증?", add: ["corr", "상관관계", "함께 변한다"], label: "상관", title: "신호와 보고가 함께 변한다", subtitle: "진단에 중요", takeaway: "**상관관계**는 진단과 이론에 중요하다.", narration: "특정 뇌 신호와 통증 보고가 함께 변한다는 상관관계가 있다.", mentions: ["상관관계"] },
    { claim: "왜 그 질감?", add: ["whole", "완전한 설명", "아직 안 정해짐"], label: "설명", title: "함께 변해도 결정 안 되는 것", subtitle: "남는 물음", takeaway: "**완전한 설명**은 따로 따져야 한다.", narration: "상관관계만으로는 왜 그 질감이 생기는지 같은 완전한 설명이 결정되지 않는다.", mentions: ["완전한 설명", "상관관계"] },
    { claim: "남으면 의심?", add: ["care", "돌봄 대응", "말·행동 존중"], label: "돌봄", title: "설명이 남아도 대응한다", subtitle: "돌봄의 기준", takeaway: "**돌봄 대응**은 설명을 기다리지 않는다.", narration: "설명이 남았다는 이유로 증언을 의심할 수 없다. 놓칠 비용이 크면 제한된 증거로도 돌봄 대응을 한다.", mentions: ["돌봄 대응"] },
  ]),
};
