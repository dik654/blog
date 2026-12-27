import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 화면 폭을 다 쓰는 상자를 위에서 아래로 하나씩 더한다. */
type Item = [label: string, role: string, tone?: ShortNode["tone"]];

function chain(items: readonly Item[], step: number): ShortDiagram {
  const nodes = items.slice(0, step + 1).map(([label, role, tone], i): ShortNode => ({ id: `n${i}`, label, role, x: C[0], y: R[i], w: 284, tone: tone ?? (i === step ? "accent" : "base") }));
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    pulses: [{ from: nodes[step - 1].id, to: nodes[step].id, kind: "request" }],
    highlight: [nodes[step].id],
  };
}

const OVERVIEW: Item[] = [["주장 한 줄", "내가 모욕당했다"], ["몸·느낌", "열감과 불쾌함"], ["지각·형성", "무시라는 뜻, 반격 충동"], ["의식", "이 모두를 알아차림"]];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-agg-over",
  tag: "한순간 나누기",
  question: "한 덩어리의 정체는?",
  scenes: [
    { label: "몸·느낌", title: "열감과 불쾌함부터 온다", subtitle: "(가정) 제안을 비웃음", diagram: chain(OVERVIEW, 1), takeaway: "**몸·느낌**을 먼저 따로 떼어 본다", narration: "주장 한 줄인 ‘내가 모욕당했다’에서 얼굴의 열감과 불쾌함을 몸·느낌으로 떼어 놓는다.", mentions: ["몸·느낌", "주장 한 줄"] },
    { label: "지각·형성", title: "뜻이 붙고 충동이 선다", subtitle: "무시와 반박 준비", diagram: chain(OVERVIEW, 2), takeaway: "**지각·형성**은 느낌과 다른 일이다", narration: "나를 무시했다고 알아차리고 반박할 말을 준비하는 일은 지각·형성으로 따로 적는다.", mentions: ["지각·형성"] },
    { label: "의식", title: "그 모두를 안다", subtitle: "다섯 가운데 마지막", diagram: chain(OVERVIEW, 3), takeaway: "**의식**까지 넣으면 다섯 집합이다", narration: "이 모든 것을 알아차리는 의식까지 놓으면 한 덩어리였던 사건이 다섯으로 나뉜다.", mentions: ["의식"] },
  ],
};

const PICTURE: Item[] = [["열감·충동", "강도가 달라진다"], ["경험은 있다", "머무는 실체는 아님"], ["명령해 보기", "뜻대로 되지 않는다"], ["내 것의 범위", "다시 살핀다"]];

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-agg-checks",
  tag: "두 가지 검사",
  question: "변하면 없는 걸까?",
  scenes: [
    { label: "변화", title: "변해도 일어난다", subtitle: "변화의 검사", diagram: chain(PICTURE, 1), takeaway: "**경험은 있다**, 다만 그대로 머물지 않는다", narration: "열감·충동의 강도가 달라져도 경험은 있다. 같은 모습으로 머무는 실체라고 하기 어려울 뿐이다.", mentions: ["경험은 있다", "열감·충동"] },
    { label: "통제", title: "명령이 듣지 않는다", subtitle: "통제의 검사", diagram: chain(PICTURE, 2), takeaway: "**명령해 보기**로 통제의 한계가 드러난다", narration: "아프지 마라, 떠오르지 마라고 명령해 보기를 해도 늘 그대로 만들 수는 없다.", mentions: ["명령해 보기"] },
    { label: "범위", title: "붙잡던 범위를 다시 본다", subtitle: "조건에 기대는 경험", diagram: chain(PICTURE, 3), takeaway: "**내 것의 범위**를 다시 살필 수 있다", narration: "완전한 주인이라는 기대를 실제 조건 의존성과 대조하면 내 것의 범위를 다시 보게 된다.", mentions: ["내 것의 범위"] },
  ],
};

const NEED: Item[] = [["첫 고통", "모욕의 불쾌함"], ["요구", "이 감정은 없어야 한다"], ["뒤의 고통", "되풀이로 더해질 수"], ["바꿀 조건", "상대·조직 권력·반응"]];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-agg-need",
  tag: "더해지는 고통",
  question: "괴로움은 왜 늘까?",
  scenes: [
    { label: "요구", title: "느낌에 요구가 붙는다", subtitle: "존중받아야 한다", diagram: chain(NEED, 1), takeaway: "**첫 고통**에 **요구**가 얹힌다", narration: "모욕의 불쾌함이라는 첫 고통 위에 이 감정은 없어야 한다는 요구가 얹힌다.", mentions: ["첫 고통", "요구"] },
    { label: "되풀이", title: "사건을 거듭 되감는다", subtitle: "뒤따르는 반응", diagram: chain(NEED, 2), takeaway: "**뒤의 고통**은 더해질 수 있다", narration: "요구에 사건을 되풀이하는 반응이 겹치면 뒤의 고통이 더해질 수 있다.", mentions: ["뒤의 고통", "요구"] },
    { label: "조건", title: "마음만 바꾸라는 말이 아니다", subtitle: "상대와 조직도 본다", diagram: chain(NEED, 3), takeaway: "**바꿀 조건**은 내 마음 밖에도 있다", narration: "바꿀 조건에는 내 반응뿐 아니라 상대의 행동과 조직의 권력도 들어간다.", mentions: ["바꿀 조건"] },
  ],
};

const NAMES: Item[] = [["다섯 집합", "khandha"], ["무상", "anicca · 변한다"], ["괴로움", "dukkha · 따로 묻기"], ["무아", "anattā · 동일시 검사"]];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-agg-names",
  tag: "세 이름",
  question: "무상에서 곧장 무아?",
  scenes: [
    { label: "무상", title: "집합이 생기고 사라진다", subtitle: "팔리어 이름", diagram: chain(NAMES, 1), takeaway: "**다섯 집합**의 **무상**을 먼저 본다", narration: "다섯 집합은 팔리어로 khandha이고, 생기고 변하고 사라지는 성격인 무상은 anicca다.", mentions: ["다섯 집합", "무상"] },
    { label: "괴로움", title: "그 사이에 하나를 더 묻는다", subtitle: "경의 순서", diagram: chain(NAMES, 2), takeaway: "**괴로움**을 건너뛰지 않는다", narration: "SN 22.59의 문답은 무상에서 곧바로 결론으로 가지 않고 괴로움, 곧 dukkha를 따로 묻는다.", mentions: ["괴로움", "무상"] },
    { label: "무아", title: "그것을 나라고 할까", subtitle: "동일시의 검사", diagram: chain(NAMES, 3), takeaway: "**무아**는 영원한 주인과의 동일시를 겨눈다", narration: "마지막에 무아, 곧 anattā를 두어 영원하고 완전히 통제되는 자기라고 할 수 있는지 검사한다.", mentions: ["무아"] },
  ],
};

const COMPARE: Item[] = [["다섯 집합", "고정된 자아가 아니다"], ["행위의 결과", "뜻이 사라지지 않는다"], ["영원한 주인", "세우지 않으려 함"], ["해석 갈림", "부정의 범위는 어디?"]];

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "ph-agg-nihil",
  tag: "허무주의와 구분",
  question: "무아면 다 헛될까?",
  scenes: [
    { label: "결과", title: "행위에는 결과가 있다", subtitle: "다른 두 주장", diagram: chain(COMPARE, 1), takeaway: "**행위의 결과**는 여전히 설명 대상이다", narration: "다섯 집합이 고정된 자아가 아니라는 말은 행위의 결과에 뜻이 없다는 말과 다르다.", mentions: ["행위의 결과", "다섯 집합"] },
    { label: "주인 없이", title: "이어지되 주인은 없다", subtitle: "초기 불교의 설명", diagram: chain(COMPARE, 2), takeaway: "**영원한 주인** 없이 이어짐을 말한다", narration: "원인에 따른 경험의 연속을 설명하면서 영원한 주인은 세우지 않으려 했다.", mentions: ["영원한 주인"] },
    { label: "갈림", title: "연구자의 읽기도 갈린다", subtitle: "어느 쪽도 확정 아님", diagram: chain(COMPARE, 3), takeaway: "**해석 갈림**을 남겨 둔다", narration: "모든 자아를 범주적으로 부정한다는 읽기와 동일시의 집착을 겨냥한다는 읽기 사이에 해석 갈림이 있다.", mentions: ["해석 갈림"] },
  ],
};

const LIMITS: Item[] = [["SN 22.59", "중요한 출발점"], ["후대 전통", "서로 다르게 펼침"], ["10초 사례", "실험도 치료도 아님", "warn"], ["나눠 볼 범위", "분석·수행·의료·사회"]];

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-agg-limits",
  tag: "말할 수 있는 범위",
  question: "어디까지 말할까?",
  scenes: [
    { label: "후대", title: "논쟁은 더 이어진다", subtitle: "아비달마·중관·유식", diagram: chain(LIMITS, 1), takeaway: "**후대 전통** 전체를 대신하지 않는다", narration: "SN 22.59는 출발점이지만 다섯 집합과 마음을 다르게 펼친 후대 전통을 대신하지 못한다.", mentions: ["후대 전통", "SN 22.59"] },
    { label: "사례", title: "가정한 10초일 뿐", subtitle: "증거의 종류", diagram: chain(LIMITS, 2), takeaway: "**10초 사례**로 치료 효과를 말할 수 없다", narration: "10초 사례는 뇌과학 실험도 임상 치료도 아니다.", mentions: ["10초 사례"] },
    { label: "범위", title: "관찰만으로 안 되는 일", subtitle: "외상·우울·폭력", diagram: chain(LIMITS, 3), takeaway: "**나눠 볼 범위**마다 근거가 다르다", narration: "심한 외상과 구조적 폭력은 관찰만으로 풀리지 않으므로 나눠 볼 범위를 따로 정한다.", mentions: ["나눠 볼 범위"] },
  ],
};
