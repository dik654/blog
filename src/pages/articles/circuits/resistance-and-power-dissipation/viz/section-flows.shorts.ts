import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * circuits/resistance-and-power-dissipation의 절 머리 흐름 그림. 절 안에 절 전체를 보이는 그림이 없는 절에만 둔다.
 * 숫자는 모두 해당 절 본문의 값이다(회로 값은 가정).
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
const OV_R = N("right", "오른쪽 부품", "이것만 교체", C[0], R[0], "warn");
const OV_F = (role: string) => N("first", "첫 부품", role, C[1], R[1], "accent");
export const RP_OVERVIEW: ShortExplainerSpec = {
  id: "el-rp-overview",
  tag: "1절 뜻밖의 열",
  question: "어디가 뜨거워질까?",
  scenes: [
    {
      label: "교체",
      title: "갈라진 뒤의 오른쪽 부품만 바꾼다",
      subtitle: "첫 부품은 손대지 않는다",
      diagram: { nodes: [OV_R, OV_F("36 mW")], highlight: ["right"] },
      takeaway: "**오른쪽 부품**만 바꾸고 **첫 부품**은 둔다",
      narration: "갈림길을 지난 뒤의 오른쪽 부품을 바꾼다. 앞에 있는 첫 부품은 36 mW를 내고 있었다(가정).",
      mentions: ["오른쪽 부품", "첫 부품"],
    },
    {
      label: "흐름",
      title: "한 갈래가 바뀌면 공통 길의 흐름도 바뀐다",
      subtitle: "모두 첫 부품을 지난다",
      diagram: { nodes: [OV_R, OV_F("36 mW"), N("flow", "공통 흐름", "늘어난다", C[0], R[1], "store")], edges: [{ from: "right", to: "flow" }, { from: "flow", to: "first" }], highlight: ["flow"] },
      takeaway: "**공통 흐름**이 늘어난다",
      narration: "두 갈래의 흐름은 모두 첫 부품을 먼저 지난다. 그래서 한 갈래를 바꾸면 공통 흐름이 달라진다.",
      mentions: ["공통 흐름", "첫 부품"],
    },
    {
      label: "결과",
      title: "첫 부품의 열이 51.84 mW가 된다",
      subtitle: "교체한 곳만 보면 놓친다",
      diagram: { nodes: [OV_R, OV_F("51.84 mW"), N("flow", "공통 흐름", "늘어난다", C[0], R[1], "store")], edges: [{ from: "right", to: "flow" }, { from: "flow", to: "first" }], pulses: [{ from: "flow", to: "first", kind: "payload" }], highlight: ["first"] },
      takeaway: "**첫 부품**의 열은 36에서 51.84 mW로 커진다",
      narration: "바꾸지 않은 첫 부품의 열이 36에서 51.84 mW로 커진다(가정). 오른쪽 부품만 살펴서는 보이지 않는 변화다.",
      mentions: ["첫 부품", "오른쪽 부품"],
    },
  ],
};

/* 3절 case */
const CS = (first: string, left: string, right: string, rightValue: string): ShortNode[] => [
  N("src", "전원", "12 V", C[0], R[0], "muted"),
  N("first", "첫 1 kΩ", first, C[1], R[0], "accent"),
  N("left", "왼쪽 2 kΩ", left, C[0], R[1]),
  N("right", rightValue, right, C[1], R[1]),
];
const CS_EDGES = [{ from: "src", to: "first" }, { from: "first", to: "left" }, { from: "first", to: "right" }];
export const RP_CASE: ShortExplainerSpec = {
  id: "el-rp-case",
  tag: "3절 바꾸기 전후",
  question: "2를 1로 바꾸면?",
  scenes: [
    {
      label: "처음",
      title: "첫 길 6 mA, 두 갈래 3 mA씩",
      subtitle: "값은 모두 가정",
      diagram: { nodes: CS("6 mA", "3 mA", "3 mA", "오른쪽 2 kΩ"), edges: CS_EDGES },
      takeaway: "**첫 1 kΩ**의 6 mA가 3 mA씩 나뉜다",
      narration: "전원 12 V에 첫 1 kΩ과 2 kΩ 갈래 둘을 이으면 첫 길에 6 mA, 갈래마다 3 mA가 흐른다.",
      mentions: ["전원", "첫 1 kΩ"],
    },
    {
      label: "교체",
      title: "오른쪽만 1 kΩ으로 바꾼다",
      subtitle: "연결 모양은 그대로",
      diagram: { nodes: CS("6 mA→?", "3 mA→?", "3 mA→?", "오른쪽 1 kΩ"), edges: CS_EDGES, highlight: ["right"] },
      takeaway: "**오른쪽 1 kΩ** 하나만 바뀐다",
      narration: "연결은 그대로 두고 오른쪽 1 kΩ만 새로 끼운다. 세 흐름은 다시 구해야 한다.",
      mentions: ["오른쪽 1 kΩ"],
    },
    {
      label: "결과",
      title: "7.2, 2.4, 4.8 mA",
      subtitle: "열은 51.84·11.52·23.04 mW",
      diagram: { nodes: [...CS("7.2 mA", "2.4 mA", "4.8 mA", "오른쪽 1 kΩ"), N("heat", "세 열 (mW)", "51.84 먼저", C[1], R[2], "store")], edges: CS_EDGES, highlight: ["heat"] },
      takeaway: "**왼쪽 2 kΩ**은 줄고 **첫 1 kΩ**은 늘었다",
      narration: "첫 1 kΩ은 7.2 mA, 왼쪽 2 kΩ은 2.4 mA, 오른쪽은 4.8 mA다. 세 열은 차례로 51.84·11.52·23.04 mW다.",
      mentions: ["첫 1 kΩ", "왼쪽 2 kΩ", "세 열"],
    },
  ],
};

/* 5절 why */
const WHY_A = N("a", "갈래 하나", "2 kΩ 3 mA", C[0], R[0]);
const WHY_B = N("b", "갈래 둘", "2 kΩ 3 mA", C[1], R[0]);
const WHY_IN = N("in", "원래 입구", "6 V 6 mA", C[0], R[1], "accent");
export const RP_WHY: ShortExplainerSpec = {
  id: "el-rp-why",
  tag: "5절 같은 입구",
  question: "무엇으로 바꿔 넣나?",
  scenes: [
    {
      label: "원래",
      title: "6 V에서 두 갈래가 3 mA씩 흘린다",
      subtitle: "입구에서는 6 mA",
      diagram: { nodes: [WHY_A, WHY_B, WHY_IN], edges: [{ from: "in", to: "a" }, { from: "in", to: "b" }] },
      takeaway: "**원래 입구**는 6 V에 6 mA",
      narration: "2 kΩ 갈래 하나와 갈래 둘에 6 V가 걸리면 3 mA씩 흘러, 원래 입구에서는 6 mA가 보인다.",
      mentions: ["갈래 하나", "갈래 둘", "원래 입구"],
    },
    {
      label: "4 kΩ",
      title: "4 kΩ으로 더하면 1.5 mA가 된다",
      subtitle: "원래 연결과 다르다",
      diagram: { nodes: [WHY_A, WHY_B, WHY_IN, N("bad", "4 kΩ", "1.5 mA", C[1], R[1], "warn")], highlight: ["bad"] },
      takeaway: "**4 kΩ**은 **원래 입구**와 다르다",
      narration: "두 값을 그냥 더해 4 kΩ을 넣으면 6 V에서 1.5 mA만 흘러 원래 입구의 6 mA와 어긋난다.",
      mentions: ["4 kΩ", "원래 입구"],
    },
    {
      label: "1 kΩ",
      title: "1 kΩ이면 6 V에 6 mA 그대로다",
      subtitle: "열을 셀 때는 다시 펼친다",
      diagram: { nodes: [WHY_A, WHY_B, WHY_IN, N("bad", "4 kΩ", "1.5 mA", C[1], R[1], "warn"), N("good", "1 kΩ", "6 mA", C[0], R[2], "store")], edges: [{ from: "in", to: "good" }], highlight: ["good"] },
      takeaway: "**1 kΩ** 하나가 입구에서 같게 보인다",
      narration: "1 kΩ 하나로 바꾸면 같은 6 V에 같은 6 mA가 흐른다. 내부의 열을 구할 때는 원래 연결을 다시 펼친다.",
      mentions: ["1 kΩ"],
    },
  ],
};

/* 6절 names */
const NM_S = N("s", "직렬", "전압이 더해짐", C[0], R[0], "accent");
const NM_P = N("p", "병렬", "전류가 더해짐", C[1], R[0], "accent");
export const RP_NAMES: ShortExplainerSpec = {
  id: "el-rp-names",
  tag: "6절 세 이름",
  question: "언제 무엇을 더하나?",
  scenes: [
    {
      label: "직렬",
      title: "차례로 지나면 저항을 더한다",
      subtitle: "1 kΩ 둘이면 2 kΩ",
      diagram: { nodes: [NM_S, N("s2", "R₁+R₂", "12 V 6 mA", C[0], R[1])], edges: [{ from: "s", to: "s2" }] },
      takeaway: "**직렬**은 같은 전류, 전압의 합",
      narration: "직렬에서는 같은 전류가 차례로 지난다. 12 V에 1 kΩ 둘을 이으면 6 V씩 걸리고 6 mA가 흐른다.",
      mentions: ["직렬"],
    },
    {
      label: "병렬",
      title: "같은 두 점에 붙으면 전류를 더한다",
      subtitle: "역수를 합친다",
      diagram: { nodes: [NM_S, NM_P, N("s2", "R₁+R₂", "12 V 6 mA", C[0], R[1]), N("p2", "역수의 합", "2∥2 = 1 kΩ", C[1], R[1])], edges: [{ from: "s", to: "s2" }, { from: "p", to: "p2" }], highlight: ["p"] },
      takeaway: "**병렬**은 같은 전압, 전류의 합",
      narration: "병렬에서는 두 갈래의 전압이 같고 전류가 더해진다. 그래서 저항이 아니라 역수의 합을 구한다.",
      mentions: ["병렬", "역수의 합"],
    },
    {
      label: "등가",
      title: "등가는 단자에서만 같다는 말이다",
      subtitle: "부품의 열은 따로",
      diagram: { nodes: [NM_S, NM_P, N("s2", "R₁+R₂", "12 V 6 mA", C[0], R[1]), N("p2", "역수의 합", "2∥2 = 1 kΩ", C[1], R[1]), N("eq", "등가저항", "단자에서 같음", C[0], R[2], "store")], edges: [{ from: "s", to: "s2" }, { from: "p", to: "p2" }, { from: "s2", to: "eq" }], highlight: ["eq"] },
      takeaway: "**등가저항**은 부품의 온도를 알려 주지 않는다",
      narration: "전원 단자에서 같은 전압·전류를 보이는 값이 등가저항이다. 어느 부품이 몇 mW를 내는지는 다시 펼쳐야 안다.",
      mentions: ["등가저항"],
    },
  ],
};

/* 8절 heat */
const HT = [
  N("a", "첫 1 kΩ", "7.2 mA", C[0], R[0], "accent"),
  N("b", "왼쪽 2 kΩ", "2.4 mA", C[0], R[1]),
  N("c", "오른쪽 1 kΩ", "4.8 mA", C[0], R[2]),
];
const HA = N("ha", "51.84 mW", "I²R", C[1], R[0], "store");
const HB = N("hb", "11.52 mW", "I²R", C[1], R[1], "store");
const HC = N("hc", "23.04 mW", "I²R", C[1], R[2], "store");
const HT_EDGES = [{ from: "a", to: "ha" }, { from: "b", to: "hb" }, { from: "c", to: "hc" }];
export const RP_HEAT: ShortExplainerSpec = {
  id: "el-rp-heat",
  tag: "8절 부품별 열",
  question: "어느 전류를 넣나?",
  scenes: [
    {
      label: "첫 부품",
      title: "첫 1 kΩ에는 전체 전류를 넣는다",
      subtitle: "7.2 mA의 제곱 × 1 kΩ",
      diagram: { nodes: [...HT, HA], edges: HT_EDGES.slice(0, 1), highlight: ["ha"] },
      takeaway: "**첫 1 kΩ**의 열은 51.84 mW",
      narration: "첫 1 kΩ은 전체 7.2 mA가 지나므로 51.84 mW를 낸다.",
      mentions: ["첫 1 kΩ", "51.84 mW"],
    },
    {
      label: "두 갈래",
      title: "갈래에는 갈래의 전류를 넣는다",
      subtitle: "전원 전류를 넣으면 틀린다",
      diagram: { nodes: [...HT, HA, HB, HC], edges: HT_EDGES, highlight: ["hb", "hc"] },
      takeaway: "**왼쪽 2 kΩ**에는 2.4 mA를 넣는다",
      narration: "왼쪽 2 kΩ은 2.4 mA로 11.52 mW, 오른쪽 1 kΩ은 4.8 mA로 23.04 mW다.",
      mentions: ["왼쪽 2 kΩ", "오른쪽 1 kΩ"],
    },
    {
      label: "검산",
      title: "세 열의 합이 전원이 낸 값과 같다",
      subtitle: "12 V × 7.2 mA",
      diagram: { nodes: [...HT, HA, HB, HC, N("sum", "합 86.4 mW", "전원과 같음", C[1], R[3], "accent")], edges: [...HT_EDGES, { from: "hc", to: "sum" }], highlight: ["sum"] },
      takeaway: "**합 86.4 mW**가 전원의 공급과 맞는다",
      narration: "51.84, 11.52, 23.04 mW를 더하면 합 86.4 mW이고 12 V × 7.2 mA와 같다.",
      mentions: ["합 86.4 mW"],
    },
  ],
};

/* 10절 limits */
const LM_N = N("nom", "공칭 1 kΩ", "표시된 값", C[0], R[0], "accent");
const LM_T = N("tol", "허용차", "±1%·±5%", C[1], R[1], "warn");
const LM_I = N("iv", "전류와 열", "함께 바뀜", C[0], R[2]);
export const RP_LIMITS: ShortExplainerSpec = {
  id: "el-rp-limits",
  tag: "10절 조건 바꾸기",
  question: "1 kΩ은 늘 1 kΩ?",
  scenes: [
    {
      label: "허용차",
      title: "표시된 1 kΩ에는 허용차가 있다",
      subtitle: "온도계수도 따로 있다",
      diagram: { nodes: [LM_N, LM_T], edges: [{ from: "nom", to: "tol" }] },
      takeaway: "**공칭 1 kΩ**의 실제 값은 **허용차**만큼 다르다",
      narration: "공칭 1 kΩ은 보통 한 온도에서의 값이고, 제품에는 ±1%와 ±5% 같은 허용차 선택지가 있다.",
      mentions: ["공칭 1 kΩ", "허용차"],
    },
    {
      label: "회로",
      title: "값이 달라지면 전압과 열도 함께 바뀐다",
      subtitle: "가장 불리한 조합을 본다",
      diagram: { nodes: [LM_N, LM_T, LM_I], edges: [{ from: "nom", to: "tol" }, { from: "tol", to: "iv" }], highlight: ["iv"] },
      takeaway: "**전류와 열**을 다시 계산한다",
      narration: "저항값이 달라지면 등가저항과 갈림길 전압이 바뀌고 전류와 열도 따라 바뀐다. 장착 상태의 가장 불리한 조합을 본다.",
      mentions: ["전류와 열"],
    },
    {
      label: "다음",
      title: "지금까지는 직류 정상 상태였다",
      subtitle: "막 연결한 순간은 다음 글",
      diagram: { nodes: [LM_N, LM_T, LM_I, N("next", "과도 변화", "다음 글", C[1], R[3], "muted")], edges: [{ from: "nom", to: "tol" }, { from: "tol", to: "iv" }, { from: "iv", to: "next", dashed: true }], highlight: ["next"] },
      takeaway: "**과도 변화**는 이 계산의 바깥이다",
      narration: "전원을 막 연결하면 축전기나 코일에 에너지가 쌓이거나 빠져 전류가 한동안 변한다. 이 과도 변화는 다음 글에서 다룬다.",
      mentions: ["과도 변화"],
    },
  ],
};
