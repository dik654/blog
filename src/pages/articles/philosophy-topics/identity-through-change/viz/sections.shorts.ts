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

const OVERVIEW: Item[] = [["주장 한 줄", "같은 자전거"], ["새 타이어", "닳은 것을 교체"], ["프레임까지", "하나씩 모두 교체"], ["옛 부품", "모아 한 대 더", "store"]];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "ph-bike-over",
  tag: "첫 판단",
  question: "고쳐도 같은 자전거일까?",
  scenes: [
    { label: "첫 교체", title: "타이어 하나를 간다", subtitle: "십 년 탄 자전거", diagram: chain(OVERVIEW, 1), takeaway: "**새 타이어**를 달아도 새 자전거라 하지 않는다", narration: "타이어 하나를 새 타이어로 갈아도 같은 자전거라는 주장 한 줄은 흔들리지 않는다.", mentions: ["새 타이어", "주장 한 줄"] },
    { label: "모두 교체", title: "프레임까지 바뀐다", subtitle: "체인·안장·브레이크", diagram: chain(OVERVIEW, 2), takeaway: "**프레임까지** 바꿔도 보통은 같은 자전거라 부른다", narration: "체인과 안장, 브레이크를 거쳐 프레임까지 하나씩 바꾼다.", mentions: ["프레임까지"] },
    { label: "한 대 더", title: "옛 부품이 돌아온다", subtitle: "정비사가 모은 부품", diagram: chain(OVERVIEW, 3), takeaway: "**옛 부품**으로 한 대를 더 만들면 판단이 갈린다", narration: "정비사가 떼어 둔 옛 부품을 모아 한 대 더 완성하면 처음 자전거가 어느 쪽인지 묻게 된다.", mentions: ["옛 부품"] },
  ],
};

const CLUES: Item[] = [["물질", "옛 부품 쪽에 유리"], ["연속성", "타 온 쪽에 유리"], ["기능", "출퇴근이 된다"], ["역사", "소유·수리 기록"]];

export const CLUES_SPEC: ShortExplainerSpec = {
  id: "ph-bike-clues",
  tag: "네 단서",
  question: "무엇을 보고 같다고 할까?",
  scenes: [
    { label: "두 단서", title: "물질과 연속성", subtitle: "서로 다른 쪽을 민다", diagram: chain(CLUES, 1), takeaway: "**물질**과 **연속성**은 다른 자전거를 가리킨다", narration: "물질을 보면 옛 부품으로 다시 만든 쪽이, 연속성을 보면 매일 타며 고친 쪽이 유리하다.", mentions: ["물질", "연속성"] },
    { label: "기능", title: "탈 수 있는가", subtitle: "생활의 쓰임", diagram: chain(CLUES, 2), takeaway: "**기능**도 하나의 단서다", narration: "출퇴근을 하게 해 주는 기능도 답을 한쪽으로 밀어 준다.", mentions: ["기능"] },
    { label: "기록", title: "어떤 일을 겪었나", subtitle: "소유와 수리", diagram: chain(CLUES, 3), takeaway: "**역사**까지 네 단서를 나눠 적는다", narration: "소유와 수리의 역사 기록도 따로 적어야 어떤 기준이 답을 만들었는지 보인다.", mentions: ["역사"] },
  ],
};

const KINDS: Item[] = [["새 자전거 두 대", "모양·성질이 비슷"], ["질적으로 같다", "닮았다"], ["영수증 번호", "서로 다른 두 물건", "warn"], ["수적 동일성", "바로 그 한 대"]];

export const KINDS_SPEC: ShortExplainerSpec = {
  id: "ph-bike-kinds",
  tag: "두 가지 같음",
  question: "닮으면 같은 하나일까?",
  scenes: [
    { label: "닮음", title: "똑같아 보이는 두 대", subtitle: "전시장의 새 자전거", diagram: chain(KINDS, 1), takeaway: "**새 자전거 두 대**는 **질적으로 같다**", narration: "새 자전거 두 대가 모양과 성질에서 아주 비슷하면 질적으로 같다고 말한다.", mentions: ["새 자전거 두 대", "질적으로 같다"] },
    { label: "번호", title: "그래도 두 물건", subtitle: "영수증 번호", diagram: chain(KINDS, 2), takeaway: "**영수증 번호**가 다르면 물건은 둘이다", narration: "영수증 번호가 다른 두 물건이 한 물건인 것은 아니다.", mentions: ["영수증 번호"] },
    { label: "하나", title: "바로 그 한 대", subtitle: "어제와 오늘", diagram: chain(KINDS, 3), takeaway: "**수적 동일성**은 닮음만으로 서지 않는다", narration: "어제 잠근 자전거와 오늘 찾은 자전거를 두고 수적 동일성을 말하려면 시간을 따라 이어지는 기준이 필요하다.", mentions: ["수적 동일성"] },
  ],
};

const NEED: Item[] = [["주장 한 줄", "바로 그 물건"], ["보험사", "계약한 그것인가"], ["박물관", "원본인가"], ["회사·파일", "빚과 원본"]];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-bike-need",
  tag: "기준의 쓸모",
  question: "기준은 어디에 쓸까?",
  scenes: [
    { label: "보험", title: "계약서의 그 물건", subtitle: "사고 난 자전거", diagram: chain(NEED, 1), takeaway: "**보험사**는 계약한 물건인지 가린다", narration: "보험사는 주장 한 줄, 곧 이것이 바로 그 물건이라는 말을 확인해야 한다.", mentions: ["보험사", "주장 한 줄"] },
    { label: "전시", title: "원본이라는 말", subtitle: "복원한 유물", diagram: chain(NEED, 2), takeaway: "**박물관**은 원본인지 밝혀야 한다", narration: "박물관은 복원한 유물이 원본인지를 밝혀야 한다.", mentions: ["박물관"] },
    { label: "바깥", title: "같은 구조의 물음", subtitle: "회사와 파일", diagram: chain(NEED, 3), takeaway: "**회사·파일**에서도 같은 물음이 나온다", narration: "이름과 사람이 바뀐 회사의 빚, 복사한 파일의 원본을 묻는 회사·파일 문제도 구조가 같다.", mentions: ["회사·파일"] },
  ],
};

const NAMES: Item[] = [["주장 한 줄", "바뀌면 남인가"], ["수적 동일성", "바로 그 하나"], ["질적 변화", "성질을 얻고 잃음"], ["지속 기준", "무엇이 남아야"]];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-bike-names",
  tag: "세 이름",
  question: "무엇을 가르는 말일까?",
  scenes: [
    { label: "하나", title: "계속 있는 그 하나", subtitle: "관계의 이름", diagram: chain(NAMES, 1), takeaway: "**수적 동일성**은 바로 그 하나라는 관계다", narration: "바뀌면 남인가라는 주장 한 줄 앞에 수적 동일성을 먼저 둔다.", mentions: ["수적 동일성", "주장 한 줄"] },
    { label: "변화", title: "같은 것이 바뀐다", subtitle: "색·모양·부품", diagram: chain(NAMES, 2), takeaway: "**질적 변화**가 곧 다른 물건은 아니다", narration: "질적 변화는 같은 대상이 성질을 얻거나 잃는 일이다.", mentions: ["질적 변화"] },
    { label: "규칙", title: "무엇이 남아야 하나", subtitle: "후보는 여럿", diagram: chain(NAMES, 3), takeaway: "**지속 기준**이 모든 존재에 같다는 보장은 없다", narration: "지속 기준은 무엇이 보존될 때 계속된다고 볼지 정하는 규칙이다.", mentions: ["지속 기준"] },
  ],
};

const JUDGE: Item[] = [["자전거 A", "기록이 이어짐"], ["자전거 B", "처음 부품 전부"], ["진품 전시", "B가 커질 수 있음"], ["책임 보험", "A를 볼 가능성"]];

export const JUDGE_SPEC: ShortExplainerSpec = {
  id: "ph-bike-judge",
  tag: "다시 판정",
  question: "어느 기준을 썼을까?",
  scenes: [
    { label: "두 후보", title: "이력과 재료", subtitle: "10년 뒤의 두 대", diagram: chain(JUDGE, 1), takeaway: "**자전거 A**는 이력, **자전거 B**는 재료를 가진다", narration: "자전거 A는 기록이 끊기지 않았고 자전거 B는 처음 부품을 모두 가졌지만 경로가 새로 시작한다.", mentions: ["자전거 A", "자전거 B"] },
    { label: "전시", title: "재료를 앞세우면", subtitle: "목적 하나", diagram: chain(JUDGE, 2), takeaway: "**진품 전시**에서는 B의 지위가 커질 수 있다", narration: "재료의 진품성을 앞세우는 진품 전시라면 B의 지위가 커질 수 있다.", mentions: ["진품 전시"] },
    { label: "보험", title: "기록을 앞세우면", subtitle: "다른 목적", diagram: chain(JUDGE, 3), takeaway: "**책임 보험**은 A의 기록을 볼 가능성이 크다", narration: "통근자의 책임 보험은 이어진 관리 기록을 볼 가능성이 크다. 아무 답이나 된다는 말은 아니다.", mentions: ["책임 보험"] },
  ],
};

const SHIP: Item[] = [["테세우스의 배", "낡은 목재 교체"], ["철학자들", "같은 배인가?"], ["홉스의 변형", "옛 판자로 둘째 배", "store"], ["후보 둘", "B에 해당하는 배"]];

export const SHIP_SPEC: ShortExplainerSpec = {
  id: "ph-bike-ship",
  tag: "배의 기록",
  question: "누가 무엇을 말했을까?",
  scenes: [
    { label: "기록", title: "플루타르코스가 적은 것", subtitle: "교체와 논쟁", diagram: chain(SHIP, 1), takeaway: "**철학자들**은 **테세우스의 배**를 두고 다퉜다", narration: "플루타르코스는 낡은 목재를 갈아 보존한 테세우스의 배와 철학자들의 논쟁을 적었다.", mentions: ["테세우스의 배", "철학자들"] },
    { label: "덧붙임", title: "17세기의 변형", subtitle: "『물체론』", diagram: chain(SHIP, 2), takeaway: "**홉스의 변형**에서 둘째 배가 나온다", narration: "빼낸 판자를 모아 다시 짜는 홉스의 변형은 플루타르코스의 기록에 없다.", mentions: ["홉스의 변형"] },
    { label: "충돌", title: "후보가 둘", subtitle: "두 자전거와 대응", diagram: chain(SHIP, 3), takeaway: "**후보 둘**은 홉스판에서 생긴다", narration: "같은 배라고 주장할 후보 둘이 생기는 것은 이 판본부터다.", mentions: ["후보 둘"] },
  ],
};

const PERSON: Item[] = [["자전거의 기준", "기능·부품"], ["사람", "기억·관계·책임"], ["위험한 결론", "지위가 줄어든다?", "warn"], ["별도 논증", "인격 동일성"]];

export const PERSON_SPEC: ShortExplainerSpec = {
  id: "ph-bike-person",
  tag: "적용의 한계",
  question: "사람도 부품처럼 볼까?",
  scenes: [
    { label: "옮기기", title: "자전거에서 사람으로", subtitle: "얽힌 것이 더 많다", diagram: chain(PERSON, 1), takeaway: "**사람**에게는 기억과 관계, 책임이 얽혀 있다", narration: "자전거의 기준을 사람에게 옮기기 전에 기억·관계·책임을 함께 봐야 한다.", mentions: ["자전거의 기준", "사람"] },
    { label: "위험", title: "그대로 옮기면", subtitle: "장애·기억 상실", diagram: chain(PERSON, 2), takeaway: "그대로 옮기면 **위험한 결론**이 나올 수 있다", narration: "장애나 기억 상실, 신체 변화가 지위를 줄인다는 위험한 결론이 생길 수 있다.", mentions: ["위험한 결론"] },
    { label: "남김", title: "여기서는 답하지 않는다", subtitle: "범위의 끝", diagram: chain(PERSON, 3), takeaway: "인격 동일성은 **별도 논증**으로 남긴다", narration: "법률이 정해 두어도 논쟁은 끝나지 않으며 인격 동일성에는 별도 논증이 필요하다.", mentions: ["별도 논증"] },
  ],
};
