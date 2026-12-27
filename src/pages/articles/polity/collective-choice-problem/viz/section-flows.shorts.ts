import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * polity/collective-choice-problem의 절 머리 흐름 그림(자치 조건·강제·논증의 끝).
 * 나머지 절은 기존 그림이 절 전체를 보이므로 h2 아래로 올렸다. 주인공은 글 머리 그림과 같은 "공동 결정"이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const S = (role: string) => N("state", "공동 결정", role, C[0], R[0], "accent");

/* self-governance */
const edge = N("edge", "경계", "누가 쓰나", C[1], R[1]);
const rule = N("rule", "규칙", "현지·참여", C[1], R[2]);
const watch = N("watch", "감시·제재", "책임·단계", C[0], R[2]);
const court = N("court", "분쟁·권리", "싼 해결·인정", C[0], R[3]);
const nest = N("nest", "층 겹치기", "큰 체계라면", C[1], R[3]);
const big = N("big", "오천만 명", "조건이 깨짐", C[0], R[1], "warn");

export const PL_CHOICE_GOV: ShortExplainerSpec = {
  id: "pl-choice-gov",
  tag: "부품 3 자치",
  question: "어떤 조건이면 버틸까?",
  scenes: [
    {
      label: "경계",
      title: "누가 구성원인지부터 정해야 한다",
      subtitle: "수로를 함께 쓰는 마을",
      diagram: { nodes: [S("함께 쓰는 수로"), edge], edges: [{ from: "state", to: "edge" }], pulses: [{ from: "state", to: "edge", kind: "request" }], highlight: ["edge"] },
      takeaway: "**경계**가 없으면 어긴 사람을 가릴 수 없다",
      narration: "수로를 누가 쓰고 어디까지가 그 자원인지 경계부터 정한다. 누가 구성원인지 모르면 다른 조건이 좋아도 성립하지 않는다.",
      mentions: ["경계"],
    },
    {
      label: "규칙",
      title: "현지에 맞고 이용자가 함께 고친다",
      subtitle: "부담과 몫",
      diagram: { nodes: [S("함께 쓰는 수로"), edge, rule], edges: [{ from: "edge", to: "rule" }], pulses: [{ from: "edge", to: "rule", kind: "request" }], highlight: ["rule"] },
      takeaway: "**규칙**은 바깥에서 일률로 내리면 잘 안 지켜진다",
      narration: "부담과 몫의 비율이 현지 사정과 맞물리고, 이용자들이 규칙을 바꾸는 자리에 참여해야 한다.",
      mentions: ["규칙"],
    },
    {
      label: "감시",
      title: "위반이 보이고 벌은 가볍게 시작한다",
      subtitle: "감시자와 제재",
      diagram: { nodes: [S("함께 쓰는 수로"), edge, rule, watch], edges: [{ from: "rule", to: "watch" }], pulses: [{ from: "rule", to: "watch", kind: "request" }], highlight: ["watch"] },
      takeaway: "**감시·제재**가 있어야 무임승차 유인이 눌린다",
      narration: "감시자는 이용자에게 책임을 지고, 감시·제재는 첫 위반에 최대 처벌을 매기지 않고 가벼운 것부터 올라간다.",
      mentions: ["감시·제재"],
    },
    {
      label: "분쟁·층",
      title: "다툼을 싸게 풀고 층을 겹친다",
      subtitle: "바깥의 인정",
      diagram: { nodes: [S("함께 쓰는 수로"), edge, rule, watch, court, nest], edges: [{ from: "watch", to: "court" }, { from: "court", to: "nest" }], pulses: [{ from: "court", to: "nest", kind: "request" }], highlight: ["court", "nest"] },
      takeaway: "**분쟁·권리**와 **층 겹치기**가 규칙을 받친다",
      narration: "분쟁·권리 문제, 곧 다툼을 싸게 처리할 자리와 조직할 권리의 인정이 필요하다. 자원이 큰 체계의 일부라면 층 겹치기도 필요하다.",
      mentions: ["분쟁·권리", "층 겹치기"],
    },
    {
      label: "규모",
      title: "커지면 조건이 대부분 깨진다",
      subtitle: "국방의 예 (가정)",
      diagram: { nodes: [S("국방"), edge, rule, watch, court, nest, big], edges: [{ from: "state", to: "big" }], pulses: [{ from: "state", to: "big", kind: "request" }], highlight: ["big"] },
      takeaway: "**오천만 명**의 국방에서는 서로 알아볼 수 없다",
      narration: "오천만 명의 국방에서는 누가 얼마나 냈는지 모르고, 모두가 규칙을 함께 만들 수도 감시할 수도 없다. 앞 식의 전제가 되살아난다.",
      mentions: ["오천만 명"],
    },
  ],
};

/* coercion */
const force = N("force", "강제 징수", "안 내면 불이익", C[1], R[1]);
const power = N("power", "걷는 힘", "실제로 필요", C[1], R[2]);
const use = N("use", "다른 용도", "주머니에도", C[0], R[2], "warn");
const who = N("who", "누가 쥐나", "어떻게 막나", C[0], R[3], "warn");

export const PL_CHOICE_FORCE: ShortExplainerSpec = {
  id: "pl-choice-force",
  tag: "부품 4 강제",
  question: "강제하면 끝일까?",
  scenes: [
    {
      label: "징수",
      title: "안 내면 불이익이 온다",
      subtitle: "계산이 바뀐다",
      diagram: { nodes: [S("국방"), force], edges: [{ from: "state", to: "force" }], pulses: [{ from: "state", to: "force", kind: "request" }], highlight: ["force"] },
      takeaway: "**강제 징수**는 내지 않는 쪽의 이득을 없앤다",
      narration: "강제 징수가 있으면 안 내는 사람에게 불이익이 오므로, 각자 합리적으로 판단해도 내는 쪽을 고른다.",
      mentions: ["강제 징수"],
    },
    {
      label: "힘",
      title: "걷으려면 힘이 있어야 한다",
      subtitle: "해법의 조건",
      diagram: { nodes: [S("국방"), force, power], edges: [{ from: "force", to: "power" }], pulses: [{ from: "force", to: "power", kind: "request" }], highlight: ["power"] },
      takeaway: "**걷는 힘**이 실제로 있어야 해법이 선다",
      narration: "이 해법은 조건을 하나 요구한다. 걷는 힘이 실제로 있어야 한다는 것이다.",
      mentions: ["걷는 힘"],
    },
    {
      label: "용도",
      title: "그 힘은 다른 데에도 쓸 수 있다",
      subtitle: "걷은 돈의 행방",
      diagram: { nodes: [S("국방"), force, power, use], edges: [{ from: "power", to: "use" }], pulses: [{ from: "power", to: "use", kind: "request" }], highlight: ["use"] },
      takeaway: "힘은 공공재 말고 **다른 용도**로도 쓰인다",
      narration: "걷은 돈을 국방에 쓸지 자기 주머니에 넣을지는 힘을 쥔 쪽이 정한다. 그 힘은 다른 용도로도 쓸 수 있다.",
      mentions: ["다른 용도"],
    },
    {
      label: "제어",
      title: "문제가 한 층 위로 옮겨 간다",
      subtitle: "정치의 출발",
      diagram: { nodes: [S("새 질문"), force, power, use, who], edges: [{ from: "use", to: "who" }], pulses: [{ from: "use", to: "who", kind: "request" }], highlight: ["who"] },
      takeaway: "이제 **누가 쥐나**가 다시 공동 결정이 된다",
      narration: "처음에는 공공재를 어떻게 만드느냐였는데 이제는 누가 쥐나, 그리고 멋대로 쓰지 못하게 어떻게 막느냐가 된다.",
      mentions: ["누가 쥐나"],
    },
  ],
};

/* boundary */
const lack = N("lack", "과소 공급", "여기까지 보임", C[1], R[1]);
const gov = N("gov", "정부 공급", "사람이 운영", C[1], R[2], "warn");
const next = N("next", "뒤의 글들", "빈 단계 채움", C[0], R[2], "store");

export const PL_CHOICE_BOUND: ShortExplainerSpec = {
  id: "pl-choice-bound",
  tag: "논증의 끝",
  question: "정부가 하면 될까?",
  scenes: [
    {
      label: "증명",
      title: "맡기면 모자란다는 데까지",
      subtitle: "논증의 범위",
      diagram: { nodes: [S("각자에게 맡김"), lack], edges: [{ from: "state", to: "lack" }], pulses: [{ from: "state", to: "lack", kind: "request" }], highlight: ["lack"] },
      takeaway: "보인 것은 **과소 공급**까지다",
      narration: "이 논증은 각자에게 맡기면 과소 공급이 된다는 데까지만 보였다.",
      mentions: ["과소 공급"],
    },
    {
      label: "빈 칸",
      title: "정부도 사람이 운영한다",
      subtitle: "건너뛰면 빠지는 것",
      diagram: { nodes: [S("각자에게 맡김"), lack, gov], edges: [{ from: "lack", to: "gov", dashed: true }], highlight: ["gov"] },
      takeaway: "**정부 공급**이 답이라면 한 단계를 빠뜨린 것이다",
      narration: "곧바로 정부 공급이면 된다고 건너뛸 수 없다. 정부를 운영하는 사람에게도 각자의 유인이 있다.",
      mentions: ["정부 공급"],
    },
    {
      label: "다음",
      title: "빠진 단계를 하나씩 채운다",
      subtitle: "제한·절차·한계·집행",
      diagram: { nodes: [S("각자에게 맡김"), lack, gov, next], edges: [{ from: "gov", to: "next" }], pulses: [{ from: "gov", to: "next", kind: "request" }], highlight: ["next"] },
      takeaway: "**뒤의 글들**이 그 빈 단계를 다룬다",
      narration: "뒤의 글들은 힘을 멋대로 못 쓰게 하는 장치, 누가 쥘지 정하는 절차, 그 절차의 한계, 정한 것이 집행되지 않는 문제를 다룬다.",
      mentions: ["뒤의 글들"],
    },
  ],
};
