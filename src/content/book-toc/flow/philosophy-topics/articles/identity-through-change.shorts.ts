// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-topics/identity-through-change(2권 1부 1장 1.1절).
 * 장 층(chapter:ph-identity)의 "같은 자전거" 칸(222,25)을 확대한 그림이다.
 * 주인공 "주장 한 줄"(왼쪽 위)과 자전거 A·B(둘째 줄)는 장 그림과 같은 이름이고, 셋째 줄만 절마다 바뀐다.
 * 부품 10개·10년은 글의 가정이다. 홉스의 둘째 배는 플루타르코스의 기록과 나눠 적는다.
 */
const ZOOM = { path: ["2권 주제와 전통", "같음과 책임", "같은 자전거"], origin: { x: 222, y: 25 } } as const;
type Box = [label: string, role: string, tone?: ShortNode["tone"]];

function scene(claim: string, a: Box, extra: { b?: Box; left?: Box; right?: Box; mark?: string } = {}): ShortDiagram {
  const node = (id: string, [label, role, tone]: Box, x: number, y: number): ShortNode => ({ id, label, role, x, y, tone: tone ?? "base" });
  const nodes = [node("claim", ["주장 한 줄", claim, "accent"], C[0], R[0]), node("a", a, C[0], R[1])];
  if (extra.b) nodes.push(node("b", extra.b, C[1], R[1]));
  if (extra.left) nodes.push(node("left", extra.left, C[0], R[2]));
  if (extra.right) nodes.push(node("right", extra.right, C[1], R[2]));
  return {
    nodes,
    edges: [{ from: "claim", to: "a" }, ...(extra.left ? [{ from: "a", to: "left" }] : []), ...(extra.b && extra.right ? [{ from: "b", to: "right" }] : [])],
    pulses: [{ from: "claim", to: "a", kind: "request" }],
    marks: extra.mark ? [{ x: 144, y: R[3], text: extra.mark }] : [],
    highlight: extra.left ? ["left", ...(extra.right ? ["right"] : [])] : [extra.b ? "b" : "a"],
    zoom: ZOOM,
  };
}

const A: Box = ["자전거 A", "계속 타 옴"];
const B: Box = ["자전거 B", "옛 부품 조립"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-samebike",
  tag: "같은 자전거",
  question: "다 바꿔도 같을까?",
  scenes: [
    { label: "첫 판단", title: "타이어를 갈아도 내 자전거", subtitle: "1절 · 십 년 탄 자전거", diagram: scene("같은 자전거", ["자전거 A", "새 타이어"]), takeaway: "**자전거 A**는 고쳐도 새로 산 것이 아니라고 여긴다", narration: "자전거 A의 타이어를 새것으로 갈아도 같은 자전거라는 주장 한 줄은 평범하게 받아들여진다.", mentions: ["자전거 A", "주장 한 줄"] },
    { label: "네 단서", title: "같다는 직감을 넷으로 펼친다", subtitle: "2절 · 아직 고르지 않는다", diagram: scene("무엇이 같나", A, { left: ["물질·연속성", "어디로 이어졌나"], right: ["기능·역사", "쓰임과 기록"] }), takeaway: "**물질·연속성**과 **기능·역사**를 따로 적는다", narration: "물질·연속성, 기능·역사 네 단서는 평소에는 한 대를 함께 가리킨다.", mentions: ["물질·연속성", "기능·역사"] },
    { label: "두 후보", title: "옛 부품으로 B를 만든다", subtitle: "3절 · (가정) 10년 교체", diagram: scene("처음 것은?", ["자전거 A", "새 부품 10"], { b: ["자전거 B", "옛 부품 10"], mark: "5년 뒤 옛 5·새 5" }), takeaway: "**자전거 A**와 **자전거 B**가 처음 자리를 다툰다", narration: "해마다 하나씩 바꾸면 5년 뒤 옛 5·새 5를 지난다. 10년 뒤 자전거 A는 새 부품 10개, 자전거 B는 옛 부품 10개다.", mentions: ["자전거 A", "자전거 B", "5년 뒤 옛 5·새 5"] },
    { label: "두 가지 같음", title: "닮음과 하나임을 가른다", subtitle: "4절 · 두 뜻", diagram: scene("닮으면 하나?", A, { b: B, left: ["질적 같음", "닮았다"], right: ["수적 동일성", "바로 그 하나"] }), takeaway: "**질적 같음**은 **수적 동일성**이 아니다", narration: "똑같은 새 자전거 두 대는 질적 같음을 보이지만 수적 동일성은 바로 그 한 대를 가리키는 일이다.", mentions: ["질적 같음", "수적 동일성"] },
    { label: "쓰임", title: "기준이 책임과 권리를 가른다", subtitle: "5절 · 생활의 물음", diagram: scene("그 물건인가", A, { b: B, left: ["보험사", "계약한 물건?"], right: ["박물관", "원본인가?"] }), takeaway: "**보험사**와 **박물관**은 다른 것을 지키려 한다", narration: "보험사는 계약서의 그 물건인지, 박물관은 원본인지 묻는다.", mentions: ["보험사", "박물관"] },
    { label: "세 이름", title: "변화와 지속에 이름을 붙인다", subtitle: "6절 · 지속 기준", diagram: scene("바뀌면 남?", A, { b: B, left: ["질적 변화", "성질이 바뀜"], right: ["지속 기준", "무엇이 남나"] }), takeaway: "**질적 변화**만으로 다른 물건이라 하지 않는다", narration: "질적 변화와 지속 기준을 나누면 바뀌었으니 다른 것이라는 성급한 결론을 피한다.", mentions: ["질적 변화", "지속 기준"] },
    { label: "다시 판정", title: "목적에 따라 보는 것이 다르다", subtitle: "7절 · 이유와 함께", diagram: scene("A가 처음 것?", ["자전거 A", "이력이 이어짐"], { b: ["자전거 B", "처음 재료"], left: ["책임 보험", "A 볼 가능성"], right: ["진품 전시", "B가 커질 수"] }), takeaway: "**책임 보험**과 **진품 전시**는 무게를 달리 둘 수 있다", narration: "책임 보험은 A의 기록을 볼 가능성이 크고 진품 전시라면 B의 지위가 커질 수 있다.", mentions: ["책임 보험", "진품 전시"] },
    { label: "배 기록", title: "배에도 같은 물음이 있었다", subtitle: "8절 · 둘째 배는 홉스", diagram: scene("같은 배인가", ["자전거 A", "목재 교체"], { b: ["자전거 B", "옛 판자 조립"], left: ["플루타르코스", "교체만 기록"], right: ["홉스", "둘째 배 추가"] }), takeaway: "**플루타르코스**는 교체를, **홉스**는 둘째 배를 말한다", narration: "목재 교체는 자전거 A, 옛 판자 조립은 자전거 B에 해당한다. 앞의 것은 플루타르코스의 기록이고 뒤의 것은 홉스의 변형이다.", mentions: ["자전거 A", "자전거 B", "플루타르코스", "홉스", "목재 교체", "옛 판자 조립"] },
    { label: "두 그림", title: "시간을 건너는 방식을 그린다", subtitle: "9절 · 답은 아직", diagram: scene("변해도 하나?", A, { b: B, left: ["통째 견해", "매 순간 전체"], right: ["시간 부분", "긴 존재의 토막"] }), takeaway: "**통째 견해**와 **시간 부분**은 말하는 문법이 다르다", narration: "통째 견해는 전체가 매 순간 있다고 하고 시간 부분 견해는 긴 존재의 토막들이라고 한다. 이것만으로 A와 B가 정해지지는 않는다.", mentions: ["통째 견해", "시간 부분"] },
    { label: "한계", title: "사람에게 그대로 옮기지 않는다", subtitle: "10절 · 적용 범위", diagram: scene("사람도 같게?", A, { b: B, left: ["사람", "기억·관계·책임", "warn"], right: ["인격 동일성", "별도 논증", "warn"] }), takeaway: "**사람**의 **인격 동일성**은 따로 따져야 한다", narration: "사람에게는 기억과 관계, 책임이 얽혀 있어 인격 동일성에는 별도 논증이 필요하다.", mentions: ["사람", "인격 동일성", "별도 논증"] },
  ],
};
