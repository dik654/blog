import type { ShortExplainerSpec, ShortNode, ShortPulse } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 기존 장면형 Viz가 없는 절(overview, black-box, need, names, comparison, limits)에 둔다.
 * 첫 칸의 "주장 한 줄"에서 분홍 원이 출발해 한 칸씩 옮겨 가며, 첫 장면은 칸 셋, 뒤 장면은 칸 하나를 더한다.
 */
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

function diagram(claim: string, cells: readonly Cell[], count: number) {
  const nodes: ShortNode[] = [{ id: "n0", label: "주장 한 줄", role: claim, ...SLOTS[0], tone: "accent" }];
  cells.slice(0, count).forEach(([label, role, tone], i) => {
    nodes.push({ id: `n${i + 1}`, label, role, ...SLOTS[i + 1], tone: tone ?? "base" });
  });
  const last: ShortPulse = { from: `n${count - 1}`, to: `n${count}`, kind: "request" };
  return {
    nodes,
    edges: nodes.slice(1).map((node, i) => ({ from: `n${i}`, to: node.id })),
    pulses: [last],
    highlight: count === 2 ? ["n1", "n2"] : [`n${count}`],
  };
}

export const AKAN_OVERVIEW: ShortExplainerSpec = {
  id: "ph-akan-overview",
  tag: "다리 복구",
  question: "0시간이면 같은 평가일까?",
  scenes: [
    { label: "열 가구", title: "여덟 가구는 복구에 나섰다", subtitle: "(가정) 폭우 뒤의 마을", diagram: diagram("0시간이면 같다?", [["복구 참여", "여덟 가구"], ["현장 0시간", "두 가구"]], 2), takeaway: "**복구 참여**는 여덟, **현장 0시간**은 둘", narration: "열 가구 가운데 복구 참여는 여덟 가구이고, 나머지 두 가구는 현장 0시간이다.", mentions: ["복구 참여", "현장 0시간"] },
    { label: "이유", title: "현장에 오지 못한 까닭이 다르다", subtitle: "돌봄과 거부", diagram: diagram("0시간이면 같다?", [["복구 참여", "여덟 가구"], ["현장 0시간", "두 가구"], ["이유", "돌봄·거부"]], 3), takeaway: "같은 0시간도 **이유**를 물어야 한다", narration: "한 가구는 환자를 돌봤고 다른 가구는 배분 방식이 부당하다며 거부했다. 이 이유를 지우면 둘은 구별되지 않는다.", mentions: ["이유"] },
    { label: "두 지위", title: "태어난 지위와 길러 낸 평가를 나눈다", subtitle: "아칸 인격 논의의 구분", diagram: diagram("0시간이면 같다?", [["복구 참여", "여덟 가구"], ["현장 0시간", "두 가구"], ["이유", "돌봄·거부"], ["지위와 평가", "따로 묻기"]], 4), takeaway: "**지위와 평가**를 나눠야 권리가 점수에 묶이지 않는다", narration: "아칸 인격 논의는 인간으로 태어난 지위와 도덕적 성품에 대한 평가를 구분한다. 이 지위와 평가의 구분이 다음 절의 출발점이다.", mentions: ["지위와 평가"] },
  ],
};

export const AKAN_LAYERS: ShortExplainerSpec = {
  id: "ph-akan-layers",
  tag: "네 층",
  question: "‘사람’은 한 가지 뜻일까?",
  scenes: [
    { label: "대우와 성품", title: "지위와 평가부터 갈라진다", subtitle: "첫째·둘째 층", diagram: diagram("사람은 한 뜻?", [["인간 지위", "기본 대우"], ["도덕 평가", "성품"]], 2), takeaway: "**인간 지위**와 **도덕 평가**는 다르다", narration: "살아 있는 인간이라서 받는 대우가 인간 지위이고, 너그러움과 책임을 보고 내리는 것이 도덕 평가다.", mentions: ["인간 지위", "도덕 평가"] },
    { label: "의무", title: "서로에게 기대하는 몫이 더해진다", subtitle: "셋째 층", diagram: diagram("사람은 한 뜻?", [["인간 지위", "기본 대우"], ["도덕 평가", "성품"], ["공동 의무", "돌봄·기여"]], 3), takeaway: "**공동 의무**는 서로의 돌봄과 기여를 기대한다", narration: "공동체는 서로에게 돌봄과 기여를 기대한다. 이 공동 의무가 성품을 기르는 환경이 된다.", mentions: ["공동 의무"] },
    { label: "비판", title: "그 기대를 판단하는 사람이 있다", subtitle: "넷째 층", diagram: diagram("사람은 한 뜻?", [["인간 지위", "기본 대우"], ["도덕 평가", "성품"], ["공동 의무", "돌봄·기여"], ["행위자성", "판단·비판"]], 4), takeaway: "**행위자성**은 그 기대를 비판할 수도 있다", narration: "행위자성은 공동체의 기대를 판단하고 때로 비판하는 개인의 힘이다. 관계 속에서 자란 사람도 부당함을 말할 수 있어야 한다.", mentions: ["행위자성"] },
  ],
};

export const AKAN_NEED: ShortExplainerSpec = {
  id: "ph-akan-need",
  tag: "한쪽만",
  question: "권리만 보면 충분할까?",
  scenes: [
    { label: "한쪽씩", title: "어느 한쪽만 남기면 빠지는 것이 있다", subtitle: "두 가지 실패", diagram: diagram("권리면 충분?", [["권리만", "의존이 흐림", "warn"], ["의무만", "밀려남", "warn"]], 2), takeaway: "**권리만**도 **의무만**도 한쪽을 놓친다", narration: "권리만 말하면 돌봄 속에서 능력을 얻은 사실이 흐려지고, 의무만 말하면 아픈 사람과 반대자가 밀려나기 쉽다.", mentions: ["권리만", "의무만"] },
    { label: "첫 질문", title: "누구에게나 보장할 것을 먼저 묻는다", subtitle: "인간의 지위", diagram: diagram("권리면 충분?", [["권리만", "의존이 흐림", "warn"], ["의무만", "밀려남", "warn"], ["기본 보장", "모든 인간"]], 3), takeaway: "첫 질문은 **기본 보장**이다", narration: "모든 인간에게 어떤 기본 보장을 할지가 첫 질문이다. 기여 점수는 이 자리에 끼어들지 않는다.", mentions: ["기본 보장"] },
    { label: "둘째 질문", title: "칭찬과 비판의 근거는 따로 묻는다", subtitle: "길러 이루는 인격", diagram: diagram("권리면 충분?", [["권리만", "의존이 흐림", "warn"], ["의무만", "밀려남", "warn"], ["기본 보장", "모든 인간"], ["평가 근거", "책임·기여"]], 4), takeaway: "**평가 근거**는 책임·너그러움·기여에서 찾는다", narration: "둘째 질문은 책임과 너그러움, 공동선에 대한 기여를 무슨 근거로 칭찬하거나 비판할지다. 이것이 평가 근거다.", mentions: ["평가 근거"] },
  ],
};

export const AKAN_NAMES: ShortExplainerSpec = {
  id: "ph-akan-names",
  tag: "세 이름",
  question: "세 이름은 무엇을 가리킬까?",
  scenes: [
    { label: "두 이름", title: "태어난 지위와 길러 낸 평가", subtitle: "Stanford 항목의 구분", diagram: diagram("덜 된 사람?", [["생물학적 인간", "태어남·생명"], ["도덕적 인격", "길러 이룸"]], 2), takeaway: "**생물학적 인간**과 **도덕적 인격**은 다르다", narration: "생물학적 인간은 태어남과 생명에 근거한 지위이고, 도덕적 인격은 좋은 성품과 책임 있는 행동을 길러 얻는 평가다.", mentions: ["생물학적 인간", "도덕적 인격"] },
    { label: "관계", title: "관계를 다시 바꾸는 힘", subtitle: "셋째 이름", diagram: diagram("덜 된 사람?", [["생물학적 인간", "태어남·생명"], ["도덕적 인격", "길러 이룸"], ["행위자성", "관계를 바꿈"]], 3), takeaway: "**행위자성**은 얻은 능력으로 관계를 바꾼다", narration: "남과 제도 속에서 능력을 얻고 다시 관계를 바꾸는 힘이 관계적 행위자성이다.", mentions: ["행위자성"] },
    { label: "오크라", title: "기본 대우의 근거를 어디에 두나", subtitle: "Stanford 항목", diagram: diagram("덜 된 사람?", [["생물학적 인간", "태어남·생명"], ["도덕적 인격", "길러 이룸"], ["행위자성", "관계를 바꿈"], ["오크라", "존중의 근거"]], 4), takeaway: "항목은 **오크라**에서 줄일 수 없는 존중을 찾는다", narration: "Stanford 항목은 오크라를 지닌 사람이 무엇을 성취했든 줄일 수 없는 존중과 그에 맞는 권리를 갖는다고 설명한다.", mentions: ["오크라"] },
  ],
};

export const AKAN_COMPARE: ShortExplainerSpec = {
  id: "ph-akan-compare",
  tag: "넓은 비교",
  question: "아프리카의 답은 하나일까?",
  scenes: [
    { label: "공통 강조", title: "여러 전통이 공동선을 말한다", subtitle: "비교 연구의 소개", diagram: diagram("답은 하나?", [["여러 전통", "아프리카 윤리"], ["공동선", "상호 도움"]], 2), takeaway: "**여러 전통**에서 **공동선**이 자주 나타난다", narration: "비교 연구는 복지와 연대, 상호 도움, 공동선을 강조하는 여러 전통을 소개한다.", mentions: ["여러 전통", "공동선"] },
    { label: "차이", title: "하나의 체계로 묶을 수는 없다", subtitle: "아칸·요루바·우분투", diagram: diagram("답은 하나?", [["여러 전통", "아프리카 윤리"], ["공동선", "상호 도움"], ["다른 체계", "아칸·요루바"]], 3), takeaway: "아칸과 요루바, 남부 사상은 **다른 체계**다", narration: "아칸, 요루바, 우분투 계열의 남부 아프리카 사상과 다른 지역의 전통은 다른 체계다.", mentions: ["다른 체계"] },
    { label: "논쟁", title: "존엄의 근거와 권리의 자리도 다툰다", subtitle: "공통점은 질문", diagram: diagram("답은 하나?", [["여러 전통", "아프리카 윤리"], ["공동선", "상호 도움"], ["다른 체계", "아칸·요루바"], ["남은 논쟁", "존엄과 권리"]], 4), takeaway: "넓은 공통점은 답이 아니라 **남은 논쟁**의 시작이다", narration: "공동체적 인격을 강조하는 설명 안에서도 존엄의 근거와 개인 권리의 위치는 여전히 논쟁거리다.", mentions: ["남은 논쟁"] },
  ],
};

export const AKAN_LIMITS: ShortExplainerSpec = {
  id: "ph-akan-limits",
  tag: "경계",
  question: "인격 평가가 권리를 정해도 될까?",
  scenes: [
    { label: "위험", title: "덜 된 사람이라는 말이 배제가 된다", subtitle: "평가가 조건이 될 때", diagram: diagram("평가가 권리?", [["인격 평가", "칭찬과 비판"], ["반대자 배제", "권력의 남용", "warn"]], 2), takeaway: "**인격 평가**가 권리의 조건이면 **반대자 배제**가 쉽다", narration: "인격 평가가 투표·교육·의료·재판의 조건이 되면 반대자 배제에 쓰일 수 있다.", mentions: ["인격 평가", "반대자 배제"] },
    { label: "분리", title: "권리는 점수와 떼어 놓는다", subtitle: "법적 지위", diagram: diagram("평가가 권리?", [["인격 평가", "칭찬과 비판"], ["반대자 배제", "권력의 남용", "warn"], ["기본 권리", "점수와 분리"]], 3), takeaway: "**기본 권리**는 칭찬 점수와 분리한다", narration: "기본 권리와 법적 지위는 도덕적 칭찬의 점수와 분리한다.", mentions: ["기본 권리"] },
    { label: "견제", title: "평가에는 이의를 제기할 길을 둔다", subtitle: "권력 견제", diagram: diagram("평가가 권리?", [["인격 평가", "칭찬과 비판"], ["반대자 배제", "권력의 남용", "warn"], ["기본 권리", "점수와 분리"], ["이의 제기", "권력 견제"]], 4), takeaway: "**이의 제기**와 권력 견제를 평가에 둔다", narration: "공동체의 평가에는 이의 제기와 권력 견제가 필요하다.", mentions: ["이의 제기"] },
  ],
};
