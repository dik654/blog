import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 화면 폭을 다 쓰는 상자를 위에서 아래로 하나씩 더한다. 시장 사례는 글의 가정이다. */
type Item = [label: string, role: string];

function chain(items: readonly Item[], step: number): ShortDiagram {
  const nodes = items.slice(0, step + 1).map(([label, role], i): ShortNode => ({ id: `n${i}`, label, role, x: C[0], y: R[i], w: 284, tone: i === step ? "accent" : "base" }));
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
    pulses: [{ from: nodes[step - 1].id, to: nodes[step].id, kind: "request" }],
    highlight: [nodes[step].id],
  };
}

const OVERVIEW_ITEMS: Item[] = [["주장 한 줄", "내일 시장이 열린다"], ["네 기록", "표지·짐·표식·상인"], ["지식 통로", "프라마나"], ["학파의 논쟁", "무엇이 독립된 근거인가"]];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-pr-over",
  tag: "한 문장",
  question: "무엇을 보고 믿을까?",
  scenes: [
    { label: "기록", title: "같은 결론을 가리키는 것들", subtitle: "(가정) 강 건너 시장", diagram: chain(OVERVIEW_ITEMS, 1), takeaway: "**네 기록**이 **주장 한 줄**을 함께 가리킬 수 있다", narration: "내일 시장이 열린다는 주장 한 줄 뒤에는 표지, 짐, 표식, 상인의 말이라는 네 기록이 있을 수 있다.", mentions: ["주장 한 줄", "네 기록"] },
    { label: "통로", title: "지식이 생긴 길을 묻는다", subtitle: "프라마나", diagram: chain(OVERVIEW_ITEMS, 2), takeaway: "먼저 확인할 것은 **지식 통로**, 곧 **프라마나**다", narration: "고전 인도의 학파들은 지식이 생긴 지식 통로를 프라마나라고 불렀다.", mentions: ["지식 통로", "프라마나"] },
    { label: "논쟁", title: "무엇을 따로 세는가", subtitle: "학파마다 다른 답", diagram: chain(OVERVIEW_ITEMS, 3), takeaway: "**학파의 논쟁**은 **지식 통로**를 어떻게 셀지를 두고 벌어졌다", narration: "어느 지식 통로를 독립된 근거로 인정할지를 두고 학파의 논쟁이 벌어졌고, 이는 자아와 해탈의 입장과도 이어졌다.", mentions: ["학파의 논쟁", "지식 통로"] },
  ],
};

const BLACK_BOX_ITEMS: Item[] = [["인식 사건", "보거나 듣는다"], ["지식 통로", "어디에서 왔나"], ["오류 검사", "착각·거짓말·일반화"], ["삶의 목표", "행동과 해탈, 학파별"]];

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "ph-pr-box",
  tag: "네 구분",
  question: "본 것을 어떻게 가를까?",
  scenes: [
    { label: "통로", title: "일어난 인식의 출처를 묻는다", subtitle: "지각·추론·비교·증언", diagram: chain(BLACK_BOX_ITEMS, 1), takeaway: "**인식 사건** 다음에는 **지식 통로**를 묻는다", narration: "무언가를 보거나 듣는 인식 사건이 일어나면, 그 인식이 어느 지식 통로에서 왔는지를 묻는다.", mentions: ["인식 사건", "지식 통로"] },
    { label: "검사", title: "틀릴 조건을 살핀다", subtitle: "착각과 거짓말", diagram: chain(BLACK_BOX_ITEMS, 2), takeaway: "**오류 검사**는 착각과 거짓말, 잘못된 일반화를 살핀다", narration: "통로를 가린 뒤에는 오류 검사를 한다.", mentions: ["오류 검사"] },
    { label: "목표", title: "지식은 어디로 향하는가", subtitle: "학파마다 다름", diagram: chain(BLACK_BOX_ITEMS, 3), takeaway: "**삶의 목표**는 학파의 실재론·무아·언어관에 따라 다르다", narration: "지식은 실용 행동을 이끌기도 하고 무지와 집착에서 벗어나는 길이 되기도 해서, 삶의 목표가 학파마다 다르다.", mentions: ["삶의 목표"] },
  ],
};

const PICTURE_ITEMS: Item[] = [["여러 전통", "서로 읽고 반박"], ["세밀해진 논점", "오류·보편자·언어·증언"], ["불교의 전제", "무아·순간적 존재"], ["다른 설명", "자아 인정 상대와 갈림"]];

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "ph-pr-pic",
  tag: "논쟁망",
  question: "학파는 따로 있었을까?",
  scenes: [
    { label: "반박", title: "논증을 읽고 되받는다", subtitle: "나이야에서 자이나까지", diagram: chain(PICTURE_ITEMS, 1), takeaway: "**여러 전통**의 반박 속에서 **세밀해진 논점**이 생겼다", narration: "여러 전통이 서로의 논증을 읽고 반박하는 동안 세밀해진 논점이 나왔다.", mentions: ["여러 전통", "세밀해진 논점"] },
    { label: "전제", title: "설명 뒤에 놓인 존재론", subtitle: "불교 인식론", diagram: chain(PICTURE_ITEMS, 2), takeaway: "**불교의 전제**는 무아와 순간적 존재였다", narration: "불교 인식론 뒤에는 무아와 순간적 존재라는 불교의 전제가 있었다.", mentions: ["불교의 전제"] },
    { label: "갈림", title: "목록 뒤의 차이", subtitle: "존재론과 수행 목표", diagram: chain(PICTURE_ITEMS, 3), takeaway: "전제가 다르면 **다른 설명**이 나온다", narration: "지속하는 자아와 보편자를 인정하는 상대와는 다른 설명이 나왔다. 목록만 외우면 이 차이를 놓친다.", mentions: ["다른 설명"] },
  ],
};

const NEED_ITEMS: Item[] = [["직접 본 것", "지각도 어긋난다"], ["밧줄과 뱀", "어두운 길의 착각"], ["상인의 말", "화자·이해·전달 검사"], ["수정 절차", "오류가 드러나면 고침"]];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-pr-need",
  tag: "오류 조건",
  question: "봤으면 그만일까?",
  scenes: [
    { label: "착각", title: "본 것도 틀릴 수 있다", subtitle: "어두운 길", diagram: chain(NEED_ITEMS, 1), takeaway: "**직접 본 것**도 **밧줄과 뱀**처럼 어긋난다", narration: "직접 본 것이라도 어두운 길의 밧줄과 뱀처럼 조건에 따라 어긋날 수 있다.", mentions: ["직접 본 것", "밧줄과 뱀"] },
    { label: "증언", title: "들은 말의 검사 거리", subtitle: "믿을 만한 화자인가", diagram: chain(NEED_ITEMS, 2), takeaway: "**상인의 말**은 화자와 이해, 전달을 살핀다", narration: "상인의 말도 화자를 믿을 수 있는지, 어떻게 이해되고 전달되었는지를 검사한다.", mentions: ["상인의 말"] },
    { label: "수정", title: "참으로 두되 고친다", subtitle: "기본 태도와 절차", diagram: chain(NEED_ITEMS, 3), takeaway: "대체로 참이라 보면서 **수정 절차**를 함께 둔다", narration: "일상의 지식은 대체로 참이라는 태도를 두되 오류가 드러나면 고치는 수정 절차를 둔다.", mentions: ["수정 절차"] },
  ],
};

const SOURCE_ITEMS: Item[] = [["Stanford 개관", "거의 스무 세기"], ["여러 학파", "실재론·관념론·유무신론"], ["공통 관심", "지식이 생긴 출처"], ["남은 차이", "기억·증언 권위·해탈"]];

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "ph-pr-src",
  tag: "긴 논쟁",
  question: "공통점은 곧 합의일까?",
  scenes: [
    { label: "범위", title: "산스크리트 지식론의 장르", subtitle: "Stanford 철학백과", diagram: chain(SOURCE_ITEMS, 1), takeaway: "**Stanford 개관**은 **여러 학파**의 긴 논쟁을 말한다", narration: "Stanford 개관은 프라마나 논의를 거의 스무 세기에 걸쳐 여러 학파가 논쟁한 장르로 설명한다.", mentions: ["Stanford 개관", "여러 학파"] },
    { label: "공통", title: "무엇을 중심에 두었나", subtitle: "믿음의 출처", diagram: chain(SOURCE_ITEMS, 2), takeaway: "**공통 관심**은 믿음의 내용보다 지식의 출처였다", narration: "내용보다 지식이 생긴 출처를 중심에 둔다는 것이 공통 관심이다.", mentions: ["공통 관심"] },
    { label: "차이", title: "합의는 아니다", subtitle: "시대와 저자별로", diagram: chain(SOURCE_ITEMS, 3), takeaway: "**남은 차이**는 시대와 저자를 갈라 읽는다", narration: "공통 관심이 있어도 기억과 자기 인식, 증언의 권위, 해탈을 둘러싼 남은 차이가 있다.", mentions: ["남은 차이"] },
  ],
};

const COMPARISON_ITEMS: Item[] = [["초기 경전", "무상·무아의 설명"], ["디그나가 계열", "수백 년 뒤의 체계"], ["두 통로", "지각과 추론"], ["따로 읽기", "이어받음과 새 논증"]];

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "ph-pr-cmp",
  tag: "시간 순서",
  question: "초기와 후대는 같을까?",
  scenes: [
    { label: "두 시기", title: "사이에 수백 년이 있다", subtitle: "초기 경전과 후대", diagram: chain(COMPARISON_ITEMS, 1), takeaway: "**초기 경전**과 **디그나가 계열**은 시기가 다르다", narration: "초기 경전의 설명과 디그나가 계열의 논리 체계 사이에는 수백 년이 있다.", mentions: ["초기 경전", "디그나가 계열"] },
    { label: "체계", title: "후대가 세운 것", subtitle: "논쟁 속의 발전", diagram: chain(COMPARISON_ITEMS, 2), takeaway: "후대는 **두 통로**를 중심으로 지식론을 체계화했다", narration: "디그나가와 다르마키르티는 지각과 추론이라는 두 통로를 두고 상대와 논쟁했다.", mentions: ["두 통로"] },
    { label: "구분", title: "한 문장으로 묶지 않는다", subtitle: "시간순으로 읽기", diagram: chain(COMPARISON_ITEMS, 3), takeaway: "**따로 읽기**로 이어받은 문제와 새 논증을 가른다", narration: "따로 읽기란 이어받은 문제와 새로 생긴 전문 논증을 시간순으로 나누는 일이다.", mentions: ["따로 읽기"] },
  ],
};

const LIMITS_ITEMS: Item[] = [["여러 언어", "팔리어·티베트어 등"], ["후대 분류", "정통·비정통"], ["이 글의 범위", "지식 통로의 입구"], ["남은 과제", "자아·세계·해탈론"]];

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-pr-lim",
  tag: "남는 범위",
  question: "목록 하나로 다 보일까?",
  scenes: [
    { label: "분류", title: "전승은 여러 갈래다", subtitle: "언어와 지역", diagram: chain(LIMITS_ITEMS, 1), takeaway: "**후대 분류**는 **여러 언어**의 논쟁을 다 보여 주지 않는다", narration: "전승은 여러 언어와 지역에 걸쳐 있어 후대 분류가 실제 논쟁의 전부를 보여 주지는 않는다.", mentions: ["여러 언어", "후대 분류"] },
    { label: "범위", title: "여기서 다룬 만큼", subtitle: "입구까지", diagram: chain(LIMITS_ITEMS, 2), takeaway: "**이 글의 범위**는 지식 통로 논쟁의 입구다", narration: "이 글의 범위는 지식 통로를 둘러싼 논쟁의 입구까지다.", mentions: ["이 글의 범위"] },
    { label: "과제", title: "더 읽어야 할 것", subtitle: "별도의 시간축", diagram: chain(LIMITS_ITEMS, 3), takeaway: "**남은 과제**는 학파별 자아·세계·해탈론이다", narration: "학파마다의 자아·세계·해탈론은 별도의 시간축이 필요한 남은 과제다.", mentions: ["남은 과제"] },
  ],
};
