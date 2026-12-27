// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-topics/meaning-in-life-attraction-worth-and-commitment(2권 3장 3.2).
 * 장 그림(ph-value)의 "삶의 의미" 칸(222,99)을 확대한다. 앞에서 받는 것은 "매주 쓸 3시간", 넘기는 것은 "아이들에게 준 도움"이다.
 * 주인공 "주장 한 줄"(왼쪽 위)의 둘째 줄만 절마다 지금 따질 주장으로 바뀐다. 따질 주장이지 결론이 아니다.
 * 100시간 배분과 과학 수업은 글의 가정 사례이고, 8·9번 장면의 원전 내용은 본문이 옮긴 만큼만 적는다.
 */
const ZOOM = { path: ["2권 주제와 전통", "취향과 가치", "삶의 의미"], origin: { x: 222, y: 99 } } as const;

// 분홍 원이 도는 길: 주장 → (222,25) → (222,99) → (66,99) → (66,173) → (222,173) → (222,247)
const SLOT = {
  b: [C[1], R[0]],
  c: [C[1], R[1]],
  d: [C[0], R[1]],
  e: [C[0], R[2]],
  f: [C[1], R[2]],
  g: [C[1], R[3]],
} as const;
type Slot = keyof typeof SLOT;
type Box = readonly [slot: Slot, id: string, label: string, role: string, tone?: ShortTone];

function diagram(claim: string, boxes: readonly Box[], route: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" },
    ...boxes.map(([slot, id, label, role, tone]) => ({ id, label, role, x: SLOT[slot][0], y: SLOT[slot][1], tone })),
  ];
  const edges = route.slice(1).map((to, i) => ({ from: route[i], to }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: [{ from: last.from, to: last.to, kind: "request" as const }],
    highlight: [last.to],
    zoom: ZOOM,
  };
}

const WEEK = (role: string, tone: ShortTone = "base"): Box => ["b", "week", "한 주", role, tone];
const CLASS = (role: string, tone: ShortTone = "base"): Box => ["c", "class", "과학 수업", role, tone];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-meaning",
  tag: "삶의 의미",
  question: "좋아하면 의미 있을까?",
  scenes: [
    {
      label: "시간표",
      title: "바쁘다는 것만으로 의미가 생길까?",
      subtitle: "1절 · 깨어 있는 시간을 100으로",
      diagram: diagram("바쁘면 의미 있다", [WEEK("깨어 있는 100"), CLASS("매주 3시간")], ["claim", "week", "class"]),
      takeaway: "**과학 수업** 3시간이 뜻있는지는 시간만으로 알 수 없다",
      narration: "한 주에 깨어 있는 시간을 100이라고 놓고, 그 가운데 매주 3시간을 과학 수업에 쓴다고 해 보자. 주장 한 줄은 바쁘면 의미 있다는 것인데, 시간표만으로는 답이 나오지 않는다.",
      mentions: ["과학 수업", "주장 한 줄"],
    },
    {
      label: "네 흐름",
      title: "기분 한 점이 아니라 시간에 걸친 흐름",
      subtitle: "2절 · 끌림에서 이야기까지",
      diagram: diagram("기분이 곧 의미", [WEEK("깨어 있는 100"), CLASS("매주 3시간"), ["d", "pair", "끌림·가치", "마음과 좋음"], ["e", "story", "참여·이야기", "시간에 쌓임"]], ["claim", "week", "class", "pair", "story"]),
      takeaway: "**끌림·가치**가 **참여·이야기**로 이어지는지를 본다",
      narration: "끌림·가치를 먼저 묻고, 그것이 시간과 기술과 책임이 드는 참여·이야기로 옮겨 가는지 따라간다. 의미를 기분 한 점으로 두지 않으려는 지도다.",
      mentions: ["끌림·가치", "참여·이야기"],
    },
    {
      label: "100시간",
      title: "선택한 일만 의미 있는 것은 아니다",
      subtitle: "3절 · (가정) 45·20·20·15",
      diagram: diagram("15만 의미 있다", [WEEK("깨어 있는 100"), CLASS("15 중 3시간"), ["d", "pair", "선택한 일", "15시간"], ["e", "story", "생계·돌봄", "45·20시간"], ["f", "rest", "관계·휴식", "20시간"]], ["claim", "week", "class", "pair", "story", "rest"]),
      takeaway: "**생계·돌봄**도 관계와 능력을 키우는 일이 될 수 있다",
      narration: "100시간은 생계·돌봄에 45시간과 20시간, 관계·휴식에 20시간, 선택한 일에 15시간이 든다. 과학 수업 3시간은 그 15 안에 있지만, 나머지가 의미 없다는 뜻은 아니다.",
      mentions: ["생계·돌봄", "관계·휴식", "선택한 일", "과학 수업"],
    },
    {
      label: "세 평가",
      title: "행복·도덕·의미는 겹치되 같지 않다",
      subtitle: "4절 · 한 일을 세 번 묻기",
      diagram: diagram("즐거워야 의미", [WEEK("깨어 있는 100"), CLASS("방향이 있나"), ["d", "happy", "행복", "만족·감정"], ["e", "moral", "도덕", "해·의무·정의"]], ["claim", "week", "class", "happy", "moral"]),
      takeaway: "고된 돌봄처럼 **행복**과 의미는 갈릴 수 있다",
      narration: "행복은 만족과 감정을, 도덕은 해를 주지 않고 의무와 정의를 지키는지를 묻는다. 과학 수업을 두고는 삶에 방향을 주는지도 따로 묻는다.",
      mentions: ["행복", "도덕", "과학 수업"],
    },
    {
      label: "두 빈틈",
      title: "한쪽만 보면 반례가 생긴다",
      subtitle: "5절 · 끌림만, 가치만",
      diagram: diagram("원하면 충분하다", [WEEK("깨어 있는 100"), CLASS("무엇이 빠지나"), ["d", "liked", "해로운 일", "좋아는 한다", "warn"], ["e", "valued", "무관심한 일", "가치는 있다", "warn"]], ["claim", "week", "class", "liked", "valued"]),
      takeaway: "**해로운 일**과 **무관심한 일**을 함께 설명해야 한다",
      narration: "강한 욕구만 따지면 해로운 일도 의미를 주는지 걸리고, 사회가 정한 가치만 따지면 무관심한 일을 하며 산 삶까지 완전히 의미 있다고 해야 할 수 있다.",
      mentions: ["해로운 일", "무관심한 일"],
    },
    {
      label: "이름",
      title: "두 조건과 그 만남에 이름을 붙인다",
      subtitle: "6절 · 세 낱말",
      diagram: diagram("둘 다 필요하다", [WEEK("깨어 있는 100"), CLASS("두 조건 확인"), ["d", "liked", "주관적 끌림", "내 것으로 여김"], ["e", "valued", "객관적 가치", "추구할 이유"], ["f", "join", "결합 관점", "둘이 함께", "accent"]], ["claim", "week", "class", "liked", "valued", "join"]),
      takeaway: "**결합 관점**도 무엇이 가치 있는지는 정해 주지 않는다",
      narration: "주관적 끌림과 객관적 가치가 함께 있어야 한다는 쪽이 결합 관점이다. 얼마만큼의 끌림이 필요한지와 무엇이 가치 있는지는 여전히 논쟁이다.",
      mentions: ["주관적 끌림", "객관적 가치", "결합 관점"],
    },
    {
      label: "되먹임",
      title: "수업이 처음의 관심을 다시 바꾼다",
      subtitle: "7절 · (가정) 매주 3시간",
      diagram: diagram("관심은 그대로다", [WEEK("깨어 있는 100"), CLASS("매주 3시간"), ["d", "liked", "관심", "내용이 바뀜"], ["e", "valued", "시간·역할", "지치면 고침"], ["f", "join", "결과", "능력·신뢰"]], ["claim", "week", "class", "liked", "valued", "join"]),
      takeaway: "**결과**가 **관심**을 바꾸고, 지치면 **시간·역할**을 고친다",
      narration: "과학 수업을 반복하면 설명 능력과 신뢰가 자라고, 그 결과가 처음의 관심을 바꾼다. 소진이 오거나 도움이 안 되면 시간·역할을 고치는 것도 참여다.",
      mentions: ["과학 수업", "결과", "관심", "시간·역할"],
    },
    {
      label: "원전",
      title: "아리스토텔레스는 좋음을 활동에서 찾는다",
      subtitle: "8절 · 『니코마코스 윤리학』 1권",
      diagram: diagram("잘 삶은 기분이다", [WEEK("반복하는 활동"), CLASS("성품이 변하나"), ["d", "liked", "덕의 활동", "영혼의 활동"], ["e", "valued", "완전한 삶", "한때가 아님"]], ["claim", "week", "class", "liked", "valued"]),
      takeaway: "**덕의 활동**과 **완전한 삶**을 함께 본다",
      narration: "아리스토텔레스는 인간의 좋음을 덕의 활동, 곧 덕에 따른 영혼의 활동으로 설명하고 완전한 삶을 함께 본다. 고대 시민관에 기댄 주장이라 오늘의 유일한 답은 아니다.",
      mentions: ["덕의 활동", "완전한 삶"],
    },
    {
      label: "세 입장",
      title: "같은 수업을 세 입장이 따로 센다",
      subtitle: "9절 · 현대의 논쟁",
      diagram: diagram("어느 쪽이 옳나", [WEEK("같은 한 주"), CLASS("같은 사례"), ["d", "liked", "주관주의", "원하는 목표"], ["e", "valued", "객관주의", "욕구 밖 가치"], ["f", "join", "결합설", "가치에 관여"], ["g", "wolf", "수전 울프", "2010년 저서"]], ["claim", "week", "class", "liked", "valued", "join", "wolf"]),
      takeaway: "**수전 울프**의 **결합설**도 반례로 시험해야 한다",
      narration: "주관주의는 원하는 목표를, 객관주의는 욕구에만 달리지 않는 가치를 강조하고, 결합설은 가치 있는 대상에 긍정적으로 관여할 때 의미가 커진다고 본다. 대표 논자가 수전 울프다.",
      mentions: ["주관주의", "객관주의", "결합설", "수전 울프"],
    },
    {
      label: "한계",
      title: "큰 업적도, 늘 행복함도 조건이 아니다",
      subtitle: "10절 · 개인 탓으로 돌리지 않기",
      diagram: diagram("늘 행복해야 한다", [WEEK("여유가 다르다"), CLASS("작은 활동"), ["d", "liked", "접근 기회", "시간·건강·소득"], ["e", "valued", "차별·돌봄", "기회를 바꾼다"]], ["claim", "week", "class", "liked", "valued"]),
      takeaway: "**접근 기회**를 빼고 열정만 요구하면 제약이 가려진다",
      narration: "작은 활동도 깊은 의미를 가질 수 있지만, 접근 기회는 시간·건강·소득과 차별·돌봄 의무에 크게 좌우된다. 시간표는 자기계발 점수표가 아니다.",
      mentions: ["작은 활동", "접근 기회"],
    },
  ],
};
