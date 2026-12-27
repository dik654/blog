import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 화면 폭을 다 쓰는 상자를 위에서 아래로 하나씩 더한다. */
type Item = [label: string, role: string, tone?: ShortNode["tone"]];

function chain(items: readonly Item[], step: number): ShortDiagram {
  const nodes = items.slice(0, step + 1).map(([label, role, tone], i): ShortNode => ({ id: `n${i}`, label, role, x: C[0], y: R[i], w: 284, tone: tone ?? (i === step ? "accent" : "base") }));
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    pulses: step ? [{ from: nodes[step - 1].id, to: nodes[step].id, kind: "request" }] : [],
    highlight: [nodes[step].id],
  };
}

const OVERVIEW: Item[] = [["주장 한 줄", "전자제품 가게"], ["근거", "카드를 받는다"], ["다른 가게", "식당·약국도"], ["확인", "따라오는가?"]];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-arg-over",
  tag: "따져 볼 말",
  question: "맞을 듯하면 충분할까?",
  scenes: [
    { label: "주장", title: "그럴듯한 말 하나", subtitle: "카드를 받는 가게", diagram: chain(OVERVIEW, 1), takeaway: "**근거**는 카드를 받는다는 것 하나다", narration: "이 가게는 카드를 받으니 전자제품 가게일 것이라는 주장 한 줄에서 근거를 떼어 낸다.", mentions: ["주장 한 줄", "근거"] },
    { label: "빈틈", title: "다른 가게도 카드를 받는다", subtitle: "식당과 약국", diagram: chain(OVERVIEW, 2), takeaway: "**식당·약국**도 카드를 받는다", narration: "결론이 우연히 맞을 수는 있다. 하지만 다른 가게인 식당·약국도 카드를 받는다.", mentions: ["다른 가게", "식당·약국"] },
    { label: "질문", title: "따라오는지 확인한다", subtitle: "이 글의 물음", diagram: chain(OVERVIEW, 3), takeaway: "결론이 **근거**에서 정말 **따라오는가?**", narration: "어려운 말을 외우는 것보다 결론이 근거에서 실제로 따라오는가를 확인하는 습관이 먼저다.", mentions: ["근거", "따라오는가?"] },
  ],
};

const PICTURE: Item[] = [["참인 문장 둘", "40곳·A는 카드"], ["업종", "정해지지 않음", "warn"], ["폐점 추론", "모양은 빈틈없음"], ["24시간 영업점", "있으면 거짓", "warn"]];

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-arg-picture",
  tag: "참과 따라옴",
  question: "참이면 연결도 튼튼할까?",
  scenes: [
    { label: "새는 연결", title: "참인데 결론이 안 나온다", subtitle: "가게 A의 업종", diagram: chain(PICTURE, 1), takeaway: "**참인 문장 둘**로도 **업종**은 모른다", narration: "참인 문장 둘을 나란히 놓아도 A의 업종은 정해지지 않는다.", mentions: ["참인 문장 둘", "업종"] },
    { label: "빈틈없는 모양", title: "연결은 튼튼한 추론", subtitle: "밤 10시 폐점", diagram: chain(PICTURE, 2), takeaway: "**폐점 추론**은 모양에 빠져나갈 곳이 없다", narration: "모든 가게가 밤 10시에 닫고 A가 이 상권에 있다면 A도 10시에 닫는다. 이 폐점 추론의 모양은 빈틈없다.", mentions: ["폐점 추론"] },
    { label: "거짓 전제", title: "첫 문장이 거짓일 수 있다", subtitle: "반대의 실패", diagram: chain(PICTURE, 3), takeaway: "**24시간 영업점** 하나면 첫 문장을 고친다", narration: "24시간 영업점이 하나라도 있으면 모든 가게가 10시에 닫는다는 첫 문장은 거짓이다.", mentions: ["24시간 영업점"] },
  ],
};

const NEED: Item[] = [["결론", "A는 전자제품"], ["결과 채점", "맞음", "store"], ["경로 채점", "카드만 보았다"], ["다음 가게", "실패할 수 있음", "warn"]];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-arg-need",
  tag: "맞음과 앎",
  question: "결과만 채점해도 될까?",
  scenes: [
    { label: "결과", title: "결론은 맞았다", subtitle: "A가 실제 전자제품", diagram: chain(NEED, 1), takeaway: "**결과 채점**만 하면 통과한다", narration: "A가 실제로 전자제품 가게라면 결론은 맞고 결과 채점은 통과한다.", mentions: ["결론", "결과 채점"] },
    { label: "경로", title: "어떻게 맞혔는가", subtitle: "카드 결제뿐", diagram: chain(NEED, 2), takeaway: "**경로 채점**은 카드만 본 것을 드러낸다", narration: "경로 채점을 하면 업종을 알아낸 것이 아니라 카드만 보았다는 것이 드러난다.", mentions: ["경로 채점"] },
    { label: "재사용", title: "같은 방법을 다시 쓰면", subtitle: "다음 가게", diagram: chain(NEED, 3), takeaway: "같은 방법은 **다음 가게**에서 실패할 수 있다", narration: "우연히 맞은 방법을 다음 가게에 쓰면 실패할 수 있다.", mentions: ["다음 가게"] },
  ],
};

const NAMES: Item[] = [["전제", "이유 문장"], ["결론", "받아들일 문장"], ["타당성", "결론만 거짓 불가"], ["건전성", "타당+전제 참"]];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-arg-names",
  tag: "네 이름",
  question: "무엇에 붙는 이름일까?",
  scenes: [
    { label: "문장", title: "이유와 결론", subtitle: "문장에 붙는 이름", diagram: chain(NAMES, 1), takeaway: "이유는 **전제**, 받아들일 말은 **결론**이다", narration: "이유로 제시한 문장이 전제이고, 그 전제들로 받아들이라고 요구하는 문장이 결론이다.", mentions: ["전제", "결론"] },
    { label: "연결", title: "연결에 붙는 이름", subtitle: "현실의 참은 아직", diagram: chain(NAMES, 2), takeaway: "**타당성**은 연결의 성질이다", narration: "타당성은 전제를 모두 참으로 놓으면 결론만 거짓인 경우가 없는 연결이다.", mentions: ["타당성"] },
    { label: "합치기", title: "실제 참까지 더한다", subtitle: "두 조건", diagram: chain(NAMES, 3), takeaway: "**건전성**은 타당하고 전제도 참이어야 한다", narration: "건전성은 연결이 타당하고 실제 전제도 모두 참인 논증에 붙인다.", mentions: ["건전성"] },
  ],
};

const SOURCE: Item[] = [["전제", "긍정·부정 문장"], ["항의 관계", "결론이 따라옴"], ["추론 일반", "따라오는 구조"], ["증명", "그중 한 종류"]];

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-arg-source",
  tag: "분석론 전서",
  question: "따라오면 증명일까?",
  scenes: [
    { label: "전제", title: "전제는 긍정하거나 부정한다", subtitle: "Prior Analytics I.1", diagram: chain(SOURCE, 1), takeaway: "**전제**는 무엇을 무엇에 긍정하거나 부정한다", narration: "원전은 전제를 어떤 것을 다른 것에 긍정하거나 부정하는 문장으로 놓는다. 다음에 볼 것은 항의 관계다.", mentions: ["전제"] },
    { label: "구조", title: "항의 관계에서 결론이 나온다", subtitle: "추론의 구조", diagram: chain(SOURCE, 2), takeaway: "**항의 관계**가 **추론 일반**을 만든다", narration: "항들이 일정한 관계에 있으면 결론이 따라온다. 원전은 이 추론 일반의 구조를 먼저 다룬다.", mentions: ["항의 관계", "추론 일반"] },
    { label: "증명", title: "증명은 그중 하나다", subtitle: "I.4", diagram: chain(SOURCE, 3), takeaway: "모든 추론이 **증명**은 아니다", narration: "연결이 성립해도 전제가 지식을 주는 좋은 출발점이라는 뜻은 아니어서, 증명은 따로 구분한다.", mentions: ["증명"] },
  ],
};

const MOZI: Item[] = [["이유", "생기기 전에 필요"], ["소고", "없으면 안 됨"], ["대고", "있으면 반드시"], ["카드 결제", "업종 결정 못 함", "warn"]];

export const MOZI_SPEC: ShortExplainerSpec = {
  id: "ph-arg-mozi",
  tag: "묵가의 구분",
  question: "필요하면 충분할까?",
  scenes: [
    { label: "작은 이유", title: "필요하지만 다는 아니다", subtitle: "경상과 경설상", diagram: chain(MOZI, 1), takeaway: "**소고**는 없으면 안 되지만 있어도 확정 못 한다", narration: "『묵자』는 생기기 전에 반드시 필요한 것을 이유라 하고, 해설 편은 그 가운데 소고를 둔다.", mentions: ["이유", "소고"] },
    { label: "큰 이유", title: "있으면 반드시 그렇게 된다", subtitle: "더 큰 원인 묶음", diagram: chain(MOZI, 2), takeaway: "**대고**는 있으면 반드시 그렇게 되는 묶음이다", narration: "대고는 있으면 반드시 그렇게 되고 없으면 반드시 그렇게 되지 않는 더 큰 원인 묶음이다.", mentions: ["대고"] },
    { label: "가게에 대 보기", title: "카드 결제는 어느 쪽인가", subtitle: "이 글의 적용", diagram: chain(MOZI, 3), takeaway: "**카드 결제**만으로는 업종이 정해지지 않는다", narration: "이 글의 가정 사례에 대 보면 카드 결제는 다른 업종 50곳도 가지므로 업종을 정하기에 모자란다.", mentions: ["카드 결제"] },
  ],
};

const LIMITS: Item[] = [["말의 뜻", "어떤 결제?"], ["형식 검사", "반드시인가?"], ["확률", "40/90"], ["새 근거", "위치·간판·재고"]];

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-arg-limits",
  tag: "남는 질문",
  question: "검사 밖에는 뭐가 남나?",
  scenes: [
    { label: "뜻", title: "같은 말, 다른 대상", subtitle: "고장·특정 카드·온라인", diagram: chain(LIMITS, 1), takeaway: "**말의 뜻**을 맞춘 뒤에 **형식 검사**를 한다", narration: "말의 뜻이 흔들리면 형식 검사를 통과해도 다른 대상을 말하게 된다.", mentions: ["말의 뜻", "형식 검사"] },
    { label: "확률", title: "가능성은 다른 질문", subtitle: "90곳 중 40곳", diagram: chain(LIMITS, 2), takeaway: "**확률** 40/90은 반드시라는 뜻이 아니다", narration: "무작위로 한 곳을 골랐다면 확률 40/90이 출발점이다.", mentions: ["확률"] },
    { label: "갱신", title: "근거가 더 들어오면", subtitle: "판단은 바뀐다", diagram: chain(LIMITS, 3), takeaway: "**새 근거**가 들어오면 확률 판단이 바뀐다", narration: "위치와 간판, 재고 같은 새 근거가 들어오면 판단은 달라진다.", mentions: ["새 근거"] },
  ],
};
