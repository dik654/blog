/**
 * 본문 대응: 기존 그림이 없는 절(overview·black-box·case·picture·need·names·source·limits)의 머리 흐름.
 * mechanism·comparison 절은 CommitmentLoopViz·AttractionWorthMapViz가 절 머리를 맡는다.
 * 100시간 배분과 과학 수업은 글의 가정 사례다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 0, y: 0, tone });

// 읽는 순서대로 아래 → 오른쪽 → 아래 → 왼쪽 → 아래. 첫 장면의 상자 둘도 두 줄을 쓴다.
const PATH = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [0, 3]] as const;

/**
 * 상자를 앞에서부터 count개 보이고, 마지막으로 더한 상자까지 분홍 원이 간다.
 * 화살표는 인과를 말하는 흐름에만 두고, 나란히 읽는 항목은 선만 잇는다(dir "none").
 */
function steps(nodes: readonly ShortNode[], dir: "forward" | "none" = "none") {
  const placed = nodes.map((node, i) => ({ ...node, x: C[PATH[i][0]], y: R[PATH[i][1]] }));
  return (count: number) => {
    const shown = placed.slice(0, count);
    const edges = shown.slice(1).map((node, i) => ({ from: shown[i].id, to: node.id, dir }));
    const last = edges[edges.length - 1];
    return {
      nodes: shown,
      edges,
      pulses: [{ from: last.from, to: last.to, kind: "request" as const }],
      highlight: [last.to],
    };
  };
}

const overview = steps(
  [N("week", "깨어 있는 시간", "한 주 100", "store"), N("busy", "바쁜 일정", "이것만으론 부족", "warn"), N("mind", "마음의 끌림", "내 일로 여김"), N("worth", "가치 평가", "해로운가 좋은가"), N("stay", "오랜 참여", "둘이 만나는가", "accent")],
);

export const MN_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-mn-over",
  tag: "시간과 의미",
  question: "바쁘면 의미 있을까?",
  scenes: [
    { label: "시간표", title: "시간표는 일부만 보여 준다", subtitle: "(가정) 깨어 있는 시간 100", diagram: overview(2), takeaway: "**바쁜 일정**만으로 의미가 생기지는 않는다", narration: "깨어 있는 시간을 100으로 놓으면 무엇에 시간을 쓰는지가 보인다. 그래도 바쁜 일정만으로는 의미를 알 수 없다.", mentions: ["깨어 있는 시간", "바쁜 일정"] },
    { label: "두 물음", title: "끌리는가, 가치 있는가", subtitle: "따로 묻는 두 가지", diagram: overview(4), takeaway: "**마음의 끌림**과 **가치 평가**는 어긋날 수 있다", narration: "즐겁지만 해로운 일이 있고, 가치 있어 보이지만 마음이 안 가는 일이 있다. 그래서 마음의 끌림과 가치 평가를 나눠 묻는다.", mentions: ["마음의 끌림", "가치 평가"] },
    { label: "만남", title: "둘이 만나 오래 참여하는가", subtitle: "이 글이 따질 것", diagram: overview(5), takeaway: "두 쪽이 만나 **오랜 참여**가 되는지를 따진다", narration: "마음이 끌리는 쪽과 가치 있다고 평가할 수 있는 쪽이 어떻게 만나 오랜 참여를 낳는지 살핀다.", mentions: ["오랜 참여"] },
  ],
};

const blackBox = steps(
  [N("pull", "끌림", "자기 일로 받음"), N("worth", "가치", "나와 남에게 좋음"), N("act", "지속적 참여", "시간·기술·책임", "accent"), N("story", "삶의 이야기", "선택과 방향", "store"), N("break", "상실·제약", "흐름을 끊는다", "warn")],
  "forward",
);

export const MN_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "ph-mn-box",
  tag: "네 흐름",
  question: "의미는 기분일까?",
  scenes: [
    { label: "출발", title: "마음이 가고, 좋은 점을 묻는다", subtitle: "끌림과 가치", diagram: blackBox(2), takeaway: "**끌림**은 마음이고 **가치**는 좋은 점을 묻는다", narration: "끌림은 어떤 활동을 자기 일로 받아들이는 마음이다. 가치는 그 일이 나와 남의 삶에 실제 좋은 점을 만드는지 묻는다.", mentions: ["끌림", "가치"] },
    { label: "쌓임", title: "참여가 쌓이면 이야기가 된다", subtitle: "시간에 걸친 흐름", diagram: blackBox(4), takeaway: "**지속적 참여**가 이어지면 **삶의 이야기**가 된다", narration: "지속적 참여는 관심을 시간과 기술과 책임으로 옮긴다. 이어지면 과거의 선택과 앞으로의 방향이 삶의 이야기로 묶인다.", mentions: ["지속적 참여", "삶의 이야기"] },
    { label: "끊김", title: "이야기는 끊기기도 한다", subtitle: "꾸며 낸 미화가 아니다", diagram: blackBox(5), takeaway: "**상실·제약**은 흐름을 끊거나 바꿀 수 있다", narration: "이야기는 왜 이 약속을 이어 가고 무엇을 고칠지 설명하는 구조다. 갑작스러운 상실·제약은 그 흐름을 끊거나 바꿀 수 있다.", mentions: ["상실·제약"] },
  ],
};

const week = steps(
  [N("work", "생계·유지", "45시간"), N("care", "돌봄", "20시간"), N("rel", "관계·휴식", "20시간"), N("pick", "선택한 참여", "15시간", "accent"), N("why", "왜 중요한가", "자발성과 결과", "store"), N("skew", "책임 붕괴", "15도 어긋난다", "warn")],
);

export const MN_CASE_SHORT: ShortExplainerSpec = {
  id: "ph-mn-case",
  tag: "100시간",
  question: "어느 칸이 의미일까?",
  scenes: [
    { label: "네 몫", title: "100시간을 네 몫으로 나눈다", subtitle: "(가정) 45·20·20·15", diagram: week(4), takeaway: "**선택한 참여**는 100시간 가운데 15시간이다", narration: "생계·유지 45시간, 돌봄 20시간, 관계·휴식 20시간, 선택한 참여 15시간으로 놓는다. 권장 시간표는 아니다.", mentions: ["생계·유지", "돌봄", "관계·휴식", "선택한 참여"] },
    { label: "묻기", title: "비율보다 이유를 묻는다", subtitle: "칸마다 같은 물음", diagram: week(5), takeaway: "각 칸에 **왜 중요한가**를 묻는다", narration: "생계와 돌봄도 의미 있는 일이 될 수 있다. 각 활동이 왜 중요한가, 자발적으로 참여할 여지가 있는가, 누구에게 어떤 결과를 만드는가를 묻는다.", mentions: ["왜 중요한가"] },
    { label: "반례", title: "선택한 일도 어긋날 수 있다", subtitle: "15시간이라고 저절로는 아니다", diagram: week(6), takeaway: "다른 **책임 붕괴**를 부르면 삶을 잇지 못할 수 있다", narration: "선택한 15시간도 인정 욕구만 쫓거나 책임 붕괴를 부르면 삶을 연결하지 못할 수 있다.", mentions: ["책임 붕괴"] },
  ],
};

const picture = steps(
  [N("do", "오랜 돌봄", "고통이 따른다", "store"), N("happy", "행복", "만족·삶의 평가"), N("moral", "도덕", "해·의무·정의"), N("mean", "의미", "삶의 방향", "accent"), N("hobby", "즐거운 취미", "큰 기여 없이", "store")],
);

export const MN_PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-mn-pic",
  tag: "세 평가",
  question: "행복하면 의미일까?",
  scenes: [
    { label: "행복", title: "먼저 기분과 삶의 평가", subtitle: "어려운 사람을 오래 돌보는 일", diagram: picture(2), takeaway: "**오랜 돌봄**은 **행복**하지만은 않다", narration: "행복은 만족과 긍정적 감정, 삶의 평가를 가리킬 수 있다. 오랜 돌봄에는 고통이 따르기도 한다.", mentions: ["오랜 돌봄", "행복"] },
    { label: "도덕·의미", title: "도덕과 의미는 다른 물음", subtitle: "겹치지만 같지 않다", diagram: picture(4), takeaway: "**도덕**과 **의미**는 고통 속에서도 성립할 수 있다", narration: "도덕은 해를 주지 않고 의무와 정의를 지키는지를, 의미는 넓은 가치와 관계에 마음과 능력을 써서 삶이 방향을 갖는지를 묻는다.", mentions: ["도덕", "의미"] },
    { label: "취미", title: "취미도 의미를 줄 수 있다", subtitle: "평가 하나가 나머지를 정하지 않는다", diagram: picture(5), takeaway: "**즐거운 취미**도 삶에 **의미**를 줄 수 있다", narration: "즐거운 취미는 큰 사회적 기여가 없어도 삶에 의미를 줄 수 있다.", mentions: ["즐거운 취미", "의미"] },
  ],
};

const need = steps(
  [N("want", "강한 욕구만", "원하면 의미?"), N("bad", "잔인한 목표", "조작된 욕구", "warn"), N("rule", "사회 기준만", "정하면 의미?"), N("cold", "무관심한 삶", "선택도 없다", "warn"), N("meet", "만나는 관계", "이해·능력·수정", "accent")],
);

export const MN_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-mn-need",
  tag: "두 빈틈",
  question: "한쪽이면 충분할까?",
  scenes: [
    { label: "끌림만", title: "원하기만 하면 될까?", subtitle: "첫째 빈틈", diagram: need(2), takeaway: "**강한 욕구만** 보면 **잔인한 목표**가 걸린다", narration: "강한 욕구만 따진다면 잔인한 목표나 조작된 욕구도 의미를 줄 수 있다는 문제가 생긴다.", mentions: ["강한 욕구만", "잔인한 목표"] },
    { label: "가치만", title: "남이 정하면 될까?", subtitle: "둘째 빈틈", diagram: need(4), takeaway: "**사회 기준만** 보면 **무관심한 삶**이 걸린다", narration: "사회 기준만 따진다면 관심도 선택도 없는 무관심한 삶까지 완전히 의미 있다고 해야 할 수 있다.", mentions: ["사회 기준만", "무관심한 삶"] },
    { label: "만남", title: "그래서 만남을 살핀다", subtitle: "완벽한 균형은 아니다", diagram: need(5), takeaway: "**만나는 관계**는 반성과 수정이 가능한 참여다", narration: "많은 논의는 끌림과 어느 정도 독립적으로 좋은 가치가 만나는 관계를 살핀다. 이유를 이해하고 능력을 실제 대상에 쓰며 고칠 수 있는 참여다.", mentions: ["만나는 관계"] },
  ],
};

const names = steps(
  [N("pull", "주관적 끌림", "관심과 만족"), N("worth", "객관적 가치", "추구할 이유"), N("join", "결합 관점", "둘 다 필요", "accent"), N("open", "남는 논쟁", "기준과 정도", "warn")],
);

export const MN_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-mn-name",
  tag: "세 이름",
  question: "세 이름은 뭘 가리키나?",
  scenes: [
    { label: "두 조건", title: "마음 쪽과 좋음 쪽", subtitle: "끌림과 가치", diagram: names(2), takeaway: "**객관적 가치**는 지금의 선호와 별개로 본다", narration: "주관적 끌림은 활동을 자기 것으로 여기고 관심과 만족을 느끼는 조건이다. 객관적 가치는 지식·우정처럼 추구할 이유가 있다고 평가되는 좋음이다.", mentions: ["주관적 끌림", "객관적 가치"] },
    { label: "결합", title: "둘이 함께 있어야 한다는 입장", subtitle: "결합 관점", diagram: names(3), takeaway: "**결합 관점**은 끌림과 가치를 함께 요구한다", narration: "결합 관점은 마음이 끌리는 참여와 가치 있는 대상이 함께 있어야 의미가 생긴다고 본다.", mentions: ["결합 관점"] },
    { label: "논쟁", title: "이름이 판단을 대신하지 않는다", subtitle: "남는 물음", diagram: names(4), takeaway: "이름을 붙여도 **남는 논쟁**은 그대로다", narration: "무엇이 객관적으로 가치 있는지, 얼마만큼의 끌림이 필요한지는 여전히 논쟁거리다.", mentions: ["남는 논쟁"] },
  ],
};

const source = steps(
  [N("book", "윤리학 1권", "아리스토텔레스", "store"), N("act", "덕의 활동", "인간의 좋음", "accent"), N("life", "완전한 삶", "한때가 아님"), N("limit", "고대의 전제", "폴리스·기능", "warn"), N("use", "비교 기준", "반복과 변화")],
  "forward",
);

export const MN_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-mn-src",
  tag: "원전 읽기",
  question: "잘 산다는 건 기분일까?",
  scenes: [
    { label: "활동", title: "좋음은 활동에서 드러난다", subtitle: "『니코마코스 윤리학』 1권", diagram: source(2), takeaway: "**덕의 활동**을 인간의 좋음으로 설명한다", narration: "윤리학 1권은 인간의 좋음을 덕에 따른 영혼의 활동, 줄여서 덕의 활동으로 설명한다.", mentions: ["윤리학 1권", "덕의 활동"] },
    { label: "온 삶", title: "한때의 상태가 아니다", subtitle: "능력을 활동으로", diagram: source(3), takeaway: "한때가 아니라 **완전한 삶**을 함께 본다", narration: "잘 산다는 것은 기분 좋은 상태를 지니는 것보다 능력을 활동으로 실현하는 데 가깝고, 완전한 삶을 함께 본다.", mentions: ["완전한 삶"] },
    { label: "쓰임", title: "유일한 답이 아니라 비교 기준", subtitle: "전제를 밝히고 쓴다", diagram: source(5), takeaway: "**고대의 전제**를 밝히고 **비교 기준**으로만 쓴다", narration: "이 주장은 고대의 전제, 곧 폴리스의 시민관과 인간 기능 논증에 기댄다. 그래서 반복하는 활동과 성품·관계의 변화를 보는 비교 기준으로 쓴다.", mentions: ["고대의 전제", "비교 기준"] },
  ],
};

const limits = steps(
  [N("small", "작은 활동", "돌봄·기술·공동", "accent"), N("must", "큰 업적", "필수는 아니다"), N("bear", "참을 의무?", "고통·부당함 아님", "warn"), N("access", "접근 기회", "시간·건강·소득", "store"), N("duty", "차별·돌봄", "기회를 바꾼다", "store")],
);

export const MN_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-mn-lim",
  tag: "남는 경계",
  question: "의미는 내 열정 탓일까?",
  scenes: [
    { label: "작은 일", title: "거대한 업적이 조건은 아니다", subtitle: "늘 행복할 필요도 없다", diagram: limits(2), takeaway: "**작은 활동**도 깊은 의미를 가질 수 있다", narration: "가까운 관계를 돌보고 기술을 익히며 공동의 일을 잇는 작은 활동도 깊은 의미를 가질 수 있다. 늘 행복해야 하거나 큰 업적을 남겨야 하는 것은 아니다.", mentions: ["작은 활동", "큰 업적"] },
    { label: "고통", title: "의미가 인내를 요구하지 않는다", subtitle: "부당함은 따로 따진다", diagram: limits(3), takeaway: "의미 있다고 **참을 의무**가 생기지는 않는다", narration: "의미가 있다고 고통과 부당함을 참고 견뎌야 하는 것은 아니다. 참을 의무는 따라 나오지 않는다.", mentions: ["참을 의무"] },
    { label: "조건", title: "접근할 기회가 다르다", subtitle: "열정만 요구하면 가려진다", diagram: limits(5), takeaway: "**접근 기회**는 사회 조건에 크게 좌우된다", narration: "접근 기회는 시간·건강·소득과 차별·돌봄 의무가 크게 바꾼다. 열정을 찾으라고만 하면 이 제약이 가려진다.", mentions: ["접근 기회", "차별·돌봄"] },
  ],
};
