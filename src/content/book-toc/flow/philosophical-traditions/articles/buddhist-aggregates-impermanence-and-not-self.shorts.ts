// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophical-traditions/buddhist-aggregates-impermanence-and-not-self(2권 2부 5장 5.1절).
 * 장 층(chapter:ph-attachment)의 "모욕과 반응" 칸(222,25)을 확대한 그림이다.
 * 주인공 "주장 한 줄"(왼쪽 위)과 오른쪽 위 "10초의 화"는 그대로 두고, 둘째 줄 두 칸만 절마다 바뀐다.
 * 10초와 초 단위 구간은 글의 가정이다. 원전(SN 22.59)의 말과 가정 사례를 섞지 않는다.
 */
const ZOOM = { path: ["2권 주제와 전통", "집착과 행동", "모욕과 반응"], origin: { x: 222, y: 25 } } as const;
type Box = [label: string, role: string, tone?: ShortNode["tone"]];

function scene(claim: string, pair?: readonly [Box, Box]): ShortDiagram {
  const node = (id: string, [label, role, tone]: Box, x: number, y: number): ShortNode => ({ id, label, role, x, y, tone: tone ?? "base" });
  const nodes = [node("claim", ["주장 한 줄", claim, "accent"], C[0], R[0]), node("ten", ["10초의 화", "(가정) 모욕"], C[1], R[0])];
  if (pair) nodes.push(node("left", pair[0], C[0], R[1]), node("right", pair[1], C[1], R[1]));
  return {
    nodes,
    edges: [{ from: "claim", to: "ten" }, ...(pair ? [{ from: "claim", to: "left" }, { from: "ten", to: "right" }] : [])],
    pulses: [{ from: "claim", to: "ten", kind: "request" }],
    highlight: pair ? ["left", "right"] : ["claim", "ten"],
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-aggregates",
  tag: "모욕과 반응",
  question: "치민 화는 곧 나일까?",
  scenes: [
    { label: "한순간", title: "‘내가 당했다’로 뭉친다", subtitle: "1절 · 회의에서 생긴 일", diagram: scene("내가 당했다", [["몸·느낌", "열감·불쾌함"], ["지각~의식", "무시·충동·앎"]]), takeaway: "**10초의 화**를 한마디로 뭉치기 전에 나눠 본다", narration: "회의에서 비웃음을 들은 (가정) 10초의 화를 우리는 내가 당했다는 주장 한 줄로 합친다. 다섯 집합은 이것을 몸·느낌부터 의식까지 다시 나눠 본다.", mentions: ["10초의 화", "내가 당했다", "주장 한 줄", "몸·느낌"] },
    { label: "네 흐름", title: "과정이 이어지고 검사가 붙는다", subtitle: "2절 · 다섯 집합의 흐름", diagram: scene("하나의 나?", [["접촉→느낌", "지각→충동"], ["무상·무아", "변화·주인"]]), takeaway: "**접촉→느낌**의 흐름에 **무상·무아**를 묻는다", narration: "접촉→느낌, 지각→충동으로 이어지고 의식은 각 대상을 안다. 무상·무아는 그 변화와 주인을 살핀다.", mentions: ["접촉→느낌", "지각→충동", "무상·무아"] },
    { label: "갈림길", title: "8초에서 두 길이 갈린다", subtitle: "3절 · (가정) 초 구분", diagram: scene("되갚아야 한다", [["바로 반격", "더 커질 수"], ["한 호흡 관찰", "다른 말 가능"]]), takeaway: "**한 호흡 관찰** 뒤에는 다른 말을 고를 수 있다", narration: "8초에 바로 반격하면 감각과 느낌이 더 커질 수 있고, 한 호흡 관찰하면 다른 말을 고를 수 있다.", mentions: ["바로 반격", "한 호흡 관찰"] },
    { label: "두 검사", title: "변화와 통제를 따로 본다", subtitle: "4절 · 없다는 말은 아니다", diagram: scene("화는 곧 나?", [["변화", "강도가 달라짐"], ["통제", "뜻대로 안 됨"]]), takeaway: "**변화**해도 경험은 있고 **통제**는 다 안 된다", narration: "열감과 충동의 변화가 있다고 경험이 없는 것은 아니다. 통제를 해 보려 해도 늘 뜻대로 되지는 않는다.", mentions: ["변화", "통제"] },
    { label: "덧고통", title: "요구가 괴로움을 더한다", subtitle: "5절 · 붙잡음", diagram: scene("없어야 한다", [["첫 고통", "불쾌함"], ["뒤의 고통", "요구·되풀이"]]), takeaway: "**첫 고통** 위에 **뒤의 고통**이 얹힐 수 있다", narration: "불쾌함은 첫 고통이다. 없어야 한다는 요구와 되풀이가 뒤의 고통을 더할 수 있지만 부당한 일을 참으라는 뜻은 아니다.", mentions: ["첫 고통", "뒤의 고통", "없어야 한다"] },
    { label: "이름", title: "무상과 무아라고 부른다", subtitle: "6절 · 팔리어 이름", diagram: scene("이것이 나다?", [["무상", "anicca"], ["무아", "anattā"]]), takeaway: "**무상**에서 **무아**로 곧장 건너뛰지 않는다", narration: "무상은 anicca, 무아는 anattā다. SN 22.59의 문답은 그 사이에 괴로움을 따로 묻는다.", mentions: ["무상", "무아", "anicca", "anattā"] },
    { label: "사이", title: "느낌은 남고 명령은 풀린다", subtitle: "7절 · 관찰 넣기", diagram: scene("반격이 명령?", [["곧바로 굳힘", "충동이 커짐"], ["관찰", "명령은 아님"]]), takeaway: "**관찰**해도 느낌은 남지만 반격이 의무는 아니다", narration: "곧바로 굳힘은 지각과 충동을 서로 키운다. 관찰은 느낌을 지우지 않으며 한 번으로 습관이 없어지지도 않는다.", mentions: ["곧바로 굳힘", "관찰"] },
    { label: "경전", title: "집합마다 같은 검사를 한다", subtitle: "8절 · SN 22.59", diagram: scene("느낌은 내 것?", [["통제", "뜻대로 안 됨"], ["변화·괴로움", "내 것이랄까"]]), takeaway: "**통제**와 **변화·괴로움**을 거쳐 동일시를 묻는다", narration: "SN 22.59는 다섯 집합 하나하나에서 통제를 따지고 변화·괴로움을 물은 뒤 내 것이라 보기에 알맞은지 묻는다.", mentions: ["통제", "변화·괴로움"] },
    { label: "허무?", title: "자아 없음만 읽으면 빗나간다", subtitle: "9절 · 해석 갈림", diagram: scene("나는 없다?", [["허무주의", "책임도 무의미", "warn"], ["해석 갈림", "부정의 범위"]]), takeaway: "**허무주의**와 같지 않고 **해석 갈림**이 남는다", narration: "허무주의는 행동과 책임까지 뜻이 없다고 말한다. 다섯 집합의 검사는 그와 다르며 어디까지 부정하는지는 해석 갈림이 있다.", mentions: ["허무주의", "해석 갈림"] },
    { label: "범위", title: "한 경전과 한 사례의 끝", subtitle: "10절 · 남는 물음", diagram: scene("이걸로 끝?", [["후대 전통", "다르게 전개"], ["의료·사회", "따로 필요", "warn"]]), takeaway: "**후대 전통**과 **의료·사회**의 몫은 따로 있다", narration: "후대 전통은 이 관계를 다르게 펼쳤고, 심한 고통과 구조적 폭력에는 의료·사회의 개입이 따로 필요할 수 있다.", mentions: ["후대 전통", "의료·사회"] },
  ],
};
