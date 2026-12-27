/**
 * 본문 대응: 절 전체를 보이는 기존 그림이 없는 절(overview·case·need·names·source·comparison·limits)의 머리 흐름.
 * black-box·picture·mechanism 절은 FourLayersViz·SeenVsNecessaryViz·TwoModelsViz가 절 머리를 맡는다.
 * 불과 솜의 10번 관찰은 글의 가정 사례다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 상자를 앞에서부터 count개 보이고, 마지막으로 더한 상자까지 분홍 원이 간다. */
function steps(nodes: readonly ShortNode[], links: readonly (readonly [string, string])[]) {
  return (count: number) => {
    const shown = nodes.slice(0, count);
    const ids = new Set(shown.map((node) => node.id));
    const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
    const last = edges[edges.length - 1];
    return {
      nodes: shown,
      edges,
      pulses: last ? [{ ...last, kind: "request" as const }] : [],
      highlight: [shown[shown.length - 1].id],
    };
  };
}

/** 왼쪽 위에서 오른쪽, 아래, 왼쪽, 다시 아래로 꺾어 가는 다섯·여섯 칸 흐름. */
function chain(boxes: readonly (readonly [id: string, label: string, role: string, tone?: ShortTone])[]) {
  const slots = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
  return steps(
    boxes.map(([id, label, role, tone], i) => N(id, label, role, slots[i][0], slots[i][1], tone)),
    boxes.slice(1).map(([id], i) => [boxes[i][0], id] as const),
  );
}

const overview = chain([
  ["cotton", "마른 솜", "불씨를 댄다", "store"], ["seen", "관찰 기록", "10번 모두 탐"], ["guess", "다음 예상", "또 탈 것"],
  ["must", "필연성", "따로 따질 말", "accent"], ["falsafa", "팔사파", "자연의 힘"], ["kalam", "칼람", "신의 행위"],
]);

export const IC_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-isl-over",
  tag: "불과 솜",
  question: "열 번이면 반드시일까?",
  scenes: [
    { label: "관찰", title: "열 번 댔고 열 번 탔다", subtitle: "(가정) 같은 마른 솜", diagram: overview(3), takeaway: "**마른 솜**의 **관찰 기록**은 10번 모두 연소다", narration: "같은 마른 솜에 불씨를 열 번 댔고 열 번 모두 탔다는 관찰 기록에서 다음 예상이 나온다.", mentions: ["마른 솜", "관찰 기록", "다음 예상"] },
    { label: "예상", title: "예상과 필연은 다른 말", subtitle: "다음 번을 두고", diagram: overview(4), takeaway: "**다음 예상**에서 **필연성**까지는 따로 따져야 한다", narration: "다음 예상은 생활과 자연 탐구에 필요하다. 그러나 달리 될 수 없다는 뜻의 필연성까지 말하는 것은 별도 문제다.", mentions: ["다음 예상", "필연성"] },
    { label: "두 전통", title: "힘과 행위를 다르게 배치했다", subtitle: "고전기 아랍어권", diagram: overview(6), takeaway: "**팔사파**와 **칼람**은 원인의 자리를 다르게 놓았다", narration: "팔사파 철학자와 칼람 신학자는 자연의 힘, 신의 행위, 원인을 아는 방식을 서로 다르게 배치했다.", mentions: ["팔사파", "칼람"] },
  ],
};

const judged = chain([
  ["rec", "관찰표", "성공10 실패0", "store"], ["likely", "가능성", "높다고 예상"], ["explain", "자연 설명", "불·솜의 성질"],
  ["must", "불가능 주장", "안 탈 수 없다", "accent"], ["cond", "숨은 조건", "습도·산소"], ["open", "남는 물음", "횟수론 미정"],
]);

export const IC_CASE_SHORT: ShortExplainerSpec = {
  id: "ph-isl-case",
  tag: "추론 장부",
  question: "11번째도 반드시?",
  scenes: [
    { label: "가능성", title: "기록이 주는 강한 예상", subtitle: "성공 10, 실패 0", diagram: judged(3), takeaway: "**관찰표**는 **가능성**이 높다고 볼 이유를 준다", narration: "관찰표의 성공 10, 실패 0은 연소할 가능성을 강하게 예상할 이유가 되고, 불과 솜의 성질은 자연 설명의 재료가 된다.", mentions: ["관찰표", "가능성", "자연 설명"] },
    { label: "세 주장", title: "설명과 불가능은 또 다른 말", subtitle: "같은 기록 위의 세 문장", diagram: judged(4), takeaway: "**자연 설명**과 **불가능 주장**은 예상과 다르다", narration: "불과 솜의 성질로 연소를 말하는 자연 설명, 11번째가 타지 않을 수 없다는 불가능 주장은 가능성과 서로 다른 문장이다.", mentions: ["자연 설명", "불가능 주장", "가능성"] },
    { label: "남는 것", title: "조건을 같게 해도 남는 물음", subtitle: "형이상학의 자리", diagram: judged(6), takeaway: "**숨은 조건**을 맞춰도 **남는 물음**이 있다", narration: "숨은 조건부터 확인해야 하고, 모두 같게 했다고 해도 사물에 필연적 힘이 있는지는 남는 물음이다.", mentions: ["숨은 조건", "남는 물음"] },
  ],
};

const traditions = chain([
  ["both", "공통 도구", "이성적 논증", "store"], ["falsafa", "팔사파", "원인론을 고침"], ["sina", "이븐 시나", "한 인과 질서"],
  ["kalam", "칼람", "계시를 논증"], ["split", "무타질라", "아슈아리와 차이"], ["slogan", "이성 대 믿음", "선이 안 된다", "warn"],
]);

export const IC_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-isl-need",
  tag: "두 전통",
  question: "이성과 믿음뿐일까?",
  scenes: [
    { label: "팔사파", title: "자연의 원인을 아는 학문", subtitle: "그리스 원인론의 수용", diagram: traditions(3), takeaway: "**이븐 시나**는 궁극 원인까지 **한 인과 질서**에 둔다", narration: "팔사파는 아리스토텔레스의 원인론을 받아 고쳤고, 이븐 시나는 자연 원인과 신을 한 인과 질서에서 설명하려 했다.", mentions: ["팔사파", "이븐 시나", "한 인과 질서"] },
    { label: "칼람", title: "계시를 논증으로 다루는 쪽", subtitle: "내부 차이", diagram: traditions(5), takeaway: "**칼람** 안에서도 **무타질라**의 답은 따로 있다", narration: "칼람은 계시된 명제를 논증하며 전능·정의·책임을 논했고, 무타질라와 아슈아리는 행위 능력을 다르게 설명했다.", mentions: ["칼람", "무타질라"] },
    { label: "구호", title: "한 줄의 선으로는 나뉘지 않는다", subtitle: "두 쪽 모두 논증했다", diagram: traditions(6), takeaway: "**이성 대 믿음**은 두 전통을 나누는 선이 못 된다", narration: "두 전통이 모두 이성적 논증이라는 공통 도구를 썼으므로 이성 대 믿음으로 가를 수 없다.", mentions: ["공통 도구", "이성 대 믿음"] },
  ],
};

const names = chain([
  ["case", "불과 솜", "함께 일어남", "store"], ["falsafa", "팔사파", "철학 전통"], ["kalam", "칼람", "사변 신학"],
  ["link", "연결 논쟁", "달리 못 되나", "accent"], ["not", "이름의 뜻", "방법과 전통"], ["move", "경계", "시대로 바뀜"],
]);

export const IC_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-isl-names",
  tag: "세 이름",
  question: "이름은 무엇을 가리킬까?",
  scenes: [
    { label: "전통", title: "두 전통의 이름", subtitle: "같은 사례에 붙이기", diagram: names(3), takeaway: "**팔사파**는 철학, **칼람**은 사변 신학 전통이다", narration: "불과 솜 사례를 두고 팔사파는 논증과 자연 원인을, 칼람은 신·세계·인간 행위를 탐구했다.", mentions: ["불과 솜", "팔사파", "칼람"] },
    { label: "논쟁", title: "셋째 이름은 물음의 이름", subtitle: "필연적 연결 논쟁", diagram: names(4), takeaway: "**연결 논쟁**은 결합이 달리 될 수 없는지 묻는다", narration: "필연적 연결 논쟁, 줄여 연결 논쟁은 원인과 결과의 결합이 사물의 힘 때문에 달리 될 수 없는지 묻는다.", mentions: ["연결 논쟁"] },
    { label: "주의", title: "사람에 붙인 꼬리표가 아니다", subtitle: "움직이는 경계", diagram: names(6), takeaway: "**이름의 뜻**은 방법과 전통이고 **경계**도 바뀐다", narration: "이름의 뜻은 특정 사람이나 종교 집단이 아니라 논쟁 방법과 전통이며, 서로 개념을 빌리면서 경계도 바뀌었다.", mentions: ["이름의 뜻", "경계"] },
  ],
};

const source = chain([
  ["book", "『모순』", "20개 논의", "store"], ["q17", "열일곱 번째", "인과를 다룸"], ["pairs", "세 가지 짝", "불·음식·목"],
  ["direct", "직접 창조", "열어 둔 길"], ["second", "2차 원인", "열어 둔 길"], ["no", "자체 필연", "끝까지 거부", "warn"],
]);

export const IC_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-isl-source",
  tag: "원전",
  question: "어디까지 부정했나?",
  scenes: [
    { label: "위치", title: "인과를 다룬 열일곱 번째 논의", subtitle: "『철학자들의 모순』", diagram: source(3), takeaway: "**열일곱 번째** 논의가 **세 가지 짝**을 든다", narration: "『모순』의 열일곱 번째 논의는 불과 솜, 음식과 포만, 목 베임과 죽음이라는 세 가지 짝을 들어 연결의 필연성을 따진다.", mentions: ["『모순』", "열일곱 번째", "세 가지 짝"] },
    { label: "두 길", title: "열어 둔 두 길", subtitle: "SEP 알가잘리 항목 §7", diagram: source(5), takeaway: "**직접 창조**와 **2차 원인**을 모두 열어 둔다", narration: "Stanford 철학백과는 알가잘리가 직접 창조의 길과 신이 만든 사물을 거치는 2차 원인의 길을 모두 열어 둔다고 정리한다.", mentions: ["직접 창조", "2차 원인"] },
    { label: "거부", title: "끝까지 거부한 것", subtitle: "연결 자체의 필연", diagram: source(6), takeaway: "거부한 것은 연결의 **자체 필연**이다", narration: "그가 끝까지 거부한 것은 그 연결이 자기 안에서 필연적이라는 주장, 곧 자체 필연이다.", mentions: ["자체 필연"] },
  ],
};

const replies = chain([
  ["q", "같은 질문", "자연의 힘은?", "store"], ["sina", "이븐 시나", "가까운 원인"], ["ult", "궁극 원인", "존재가 의존"],
  ["rushd", "이븐 루시드", "알가잘리 비판"], ["know", "고유 작용", "지우면 붕괴"], ["god", "신의 자리", "빼지 않았다"],
]);

export const IC_COMPARISON_SHORT: ShortExplainerSpec = {
  id: "ph-isl-comp",
  tag: "반대편의 답",
  question: "옹호하면 신을 뺄까?",
  scenes: [
    { label: "이븐 시나", title: "가까운 원인과 궁극 원인", subtitle: "존재와 인과 질서", diagram: replies(3), takeaway: "**이븐 시나**는 **가까운 원인**과 궁극 원인을 함께 둔다", narration: "이븐 시나의 설명에서 자연 사물은 가까운 원인으로 작용하고 그 존재와 질서는 궁극 원인에 의존한다.", mentions: ["이븐 시나", "가까운 원인", "궁극 원인"] },
    { label: "루시드", title: "고유 작용을 지우면 무엇이 남나", subtitle: "지식과 본성", diagram: replies(5), takeaway: "**이븐 루시드**는 **고유 작용**이 지식의 바탕이라 본다", narration: "이븐 루시드는 사물의 고유 작용을 지우면 지식과 정의 가능한 본성도 무너진다고 알가잘리를 비판했다.", mentions: ["이븐 루시드", "고유 작용"] },
    { label: "신", title: "두 원인은 한 자리를 다투는가", subtitle: "출발점의 차이", diagram: replies(6), takeaway: "두 사람 모두 **신의 자리**를 지우지 않았다", narration: "두 철학자가 자연 설명에서 신을 뺀 것은 아니어서, 신의 자리와 자연 원인이 경쟁하는지부터 생각이 갈렸다.", mentions: ["신의 자리"] },
  ],
};

const limits = chain([
  ["after", "알가잘리 뒤", "연구는 계속", "store"], ["fields", "여러 학문", "천문·의학 등"], ["cond", "변화의 조건", "후원·전쟁 등"],
  ["line", "한 줄 요약", "과학을 끝냈다", "warn"], ["lost", "지워지는 것", "내부·후대", "warn"], ["scope", "이 글 범위", "9~12세기"],
]);

export const IC_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-isl-limits",
  tag: "범위",
  question: "한 책이 과학을 끝냈나?",
  scenes: [
    { label: "이후", title: "연구는 여러 곳에서 이어졌다", subtitle: "알가잘리 이후", diagram: limits(3), takeaway: "**변화의 조건**은 별도 자료로 살펴야 한다", narration: "알가잘리 뒤에도 여러 학문의 연구는 이어졌고, 활동이 달라진 까닭은 변화의 조건을 따로 살펴야 한다.", mentions: ["알가잘리 뒤", "여러 학문", "변화의 조건"] },
    { label: "요약", title: "한 줄 요약이 지우는 것", subtitle: "따옴표 속 두 문장", diagram: limits(5), takeaway: "**한 줄 요약**은 **지워지는 것**을 만든다", narration: "인과를 부정했다거나 과학을 끝냈다는 한 줄 요약에서 지워지는 것은 내부 논쟁과 후대 역사다.", mentions: ["한 줄 요약", "지워지는 것"] },
    { label: "범위", title: "여기서 연 것은 입구다", subtitle: "아랍어권 인과 논쟁", diagram: limits(6), takeaway: "**이 글 범위**는 9~12세기 중심의 입구다", narration: "이 글 범위는 9~12세기 중심의 아랍어권 논쟁이며 페르시아·오스만·남아시아의 후대를 대신하지 않는다.", mentions: ["이 글 범위"] },
  ],
};
