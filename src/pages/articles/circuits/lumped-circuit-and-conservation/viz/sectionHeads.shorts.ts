import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * circuits/lumped-circuit-and-conservation의 절 머리 흐름 그림.
 * 기존 그림이 없는 절(overview, case, small-circuit, handoff)에만 둔다. 숫자는 해당 글의 설명용 가정 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
export const EL_LC_OVERVIEW: ShortExplainerSpec = {
  id: "el-lc-ov",
  tag: "1절 갈림길",
  question: "왜 왼쪽도 변할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "한 길이 중간에서 둘로 갈라진다",
      subtitle: "공급 장치 뒤의 길",
      diagram: { nodes: [N("src", "공급 장치", "길 하나", C[0], R[0]), N("node", "갈림길", "둘로 나뉨", C[0], R[1], "accent")], edges: [{ from: "src", to: "node" }], highlight: ["node"] },
      takeaway: "**갈림길**에서 길 하나가 둘이 된다",
      narration: "공급 장치 뒤의 길 하나가 갈림길에서 둘로 나뉜다.",
      mentions: ["공급 장치", "갈림길"],
    },
    {
      label: "오른쪽",
      title: "오른쪽 길만 더 쉽게 통하게 바꾼다",
      subtitle: "왼쪽은 손대지 않는다",
      diagram: { nodes: [N("src", "공급 장치", "길 하나", C[0], R[0]), N("node", "갈림길", "둘로 나뉨", C[0], R[1]), N("left", "왼쪽 길", "그대로", C[0], R[2]), N("right", "오른쪽 길", "바꿈", C[1], R[2], "accent")], edges: [{ from: "src", to: "node" }, { from: "node", to: "left" }, { from: "node", to: "right" }], highlight: ["right"] },
      takeaway: "바꾼 것은 **오른쪽 길** 하나뿐이다",
      narration: "오른쪽 길만 더 쉽게 통하게 바꾸고 왼쪽 길은 그대로 둔다.",
      mentions: ["오른쪽 길", "왼쪽 길"],
    },
    {
      label: "함께",
      title: "그런데 왼쪽 흐름까지 줄어든다",
      subtitle: "두 조건을 함께 쓴다",
      diagram: { nodes: [N("src", "공급 장치", "길 하나", C[0], R[0]), N("node", "갈림길", "양 맞추기", C[0], R[1], "accent"), N("left", "왼쪽 길", "흐름 감소", C[0], R[2], "warn"), N("right", "오른쪽 길", "바꿈", C[1], R[2]), N("loop", "한 바퀴", "차이 맞추기", C[1], R[0], "accent")], edges: [{ from: "src", to: "node" }, { from: "node", to: "left" }, { from: "node", to: "right" }], highlight: ["left", "loop"] },
      takeaway: "**갈림길**과 **한 바퀴** 조건이 흐름을 함께 정한다",
      narration: "손대지 않은 왼쪽 길의 흐름이 줄어든다. 갈림길에서 양을 맞추고 한 바퀴에서 차이를 맞추면 그 까닭이 보인다.",
      mentions: ["왼쪽 길", "갈림길", "한 바퀴"],
    },
  ],
};

/* 3절 case */
export const EL_LC_CASE: ShortExplainerSpec = {
  id: "el-lc-case",
  tag: "3절 세 부품",
  question: "무엇을 놓고 셀까?",
  scenes: [
    {
      label: "공급",
      title: "양끝 차이 12 V를 주는 장치를 둔다",
      subtitle: "숫자는 모두 설명용 가정",
      diagram: { nodes: [N("src", "공급 장치", "12 V", C[0], R[0], "accent"), N("first", "첫 부품", "1 kΩ", C[0], R[1])], edges: [{ from: "src", to: "first" }], highlight: ["src"] },
      takeaway: "**공급 장치**의 12 V가 **첫 부품**으로 이어진다",
      narration: "공급 장치의 양끝 차이는 12 V이고 바로 뒤의 첫 부품은 1 kΩ이다.",
      mentions: ["공급 장치", "첫 부품"],
    },
    {
      label: "두 갈래",
      title: "2 kΩ 부품 두 개를 나란히 붙인다",
      subtitle: "아래쪽은 기준 0",
      diagram: { nodes: [N("src", "공급 장치", "12 V", C[0], R[0]), N("first", "첫 부품", "1 kΩ", C[0], R[1]), N("left", "왼쪽", "2 kΩ", C[0], R[2], "accent"), N("right", "오른쪽", "2 kΩ", C[1], R[2], "accent")], edges: [{ from: "src", to: "first" }, { from: "first", to: "left" }, { from: "first", to: "right" }], marks: [{ x: 144, y: 247, text: "아래 0 V" }], highlight: ["left", "right"] },
      takeaway: "**왼쪽**과 **오른쪽**은 같은 두 점에 닿는다",
      narration: "갈라진 왼쪽과 오른쪽 부품은 각각 2 kΩ이고, 아래 0 V를 비교 기준으로 둔다.",
      mentions: ["왼쪽", "오른쪽", "아래 0 V"],
    },
    {
      label: "처음 답",
      title: "따라가며 확인할 답은 6·3·3 mA",
      subtitle: "외우지 않고 구한다",
      diagram: { nodes: [N("src", "공급 장치", "12 V", C[0], R[0]), N("first", "첫 부품", "6 mA", C[0], R[1], "accent"), N("left", "왼쪽", "3 mA", C[0], R[2], "accent"), N("right", "오른쪽", "3 mA", C[1], R[2], "accent")], edges: [{ from: "src", to: "first" }, { from: "first", to: "left" }, { from: "first", to: "right" }], marks: [{ x: 144, y: 247, text: "아래 0 V" }] },
      takeaway: "**첫 부품** 6 mA가 3 mA씩 나뉜다",
      narration: "처음 회로의 답은 첫 부품 6 mA, 왼쪽 3 mA, 오른쪽 3 mA다.",
      mentions: ["첫 부품", "왼쪽", "오른쪽"],
    },
  ],
};

/* 6절 small-circuit */
export const EL_LC_UNITS: ShortExplainerSpec = {
  id: "el-lc-unit",
  tag: "6절 이름과 단위",
  question: "세 양은 무엇일까?",
  scenes: [
    {
      label: "전류",
      title: "1초에 지나간 전하량이 전류다",
      subtitle: "단위는 A = C/s",
      diagram: { nodes: [N("i", "전류", "1초당 전하", C[0], R[0], "accent"), N("iv", "0.006 C/s", "6 mA", C[1], R[1])], edges: [{ from: "i", to: "iv" }] },
      takeaway: "**전류** 6 mA는 1초에 0.006 C다",
      narration: "전류는 한 단면을 1초에 지나간 전하량이다. 0.006 C/s가 6 mA다.",
      mentions: ["전류", "0.006 C/s"],
    },
    {
      label: "전압",
      title: "두 점 사이 1 C의 에너지 차이",
      subtitle: "기준점을 정하고 읽는다",
      diagram: { nodes: [N("i", "전류", "1초당 전하", C[0], R[0]), N("iv", "0.006 C/s", "6 mA", C[1], R[1]), N("v", "전압", "두 점의 차이", C[0], R[2], "accent"), N("vv", "갈림길", "6 V", C[1], R[3])], edges: [{ from: "i", to: "iv" }, { from: "v", to: "vv" }], highlight: ["v"] },
      takeaway: "**전압**은 두 점 사이의 차이다",
      narration: "전압은 두 점 사이에서 1 C가 주고받는 에너지 차이다. 아래를 0 V로 두면 갈림길은 6 V다.",
      mentions: ["전압", "갈림길"],
    },
    {
      label: "저항",
      title: "차이를 흐름으로 바꾸는 부품 모델",
      subtitle: "값이 일정한 범위에서",
      diagram: { nodes: [N("v", "전압", "6 V", C[0], R[0]), N("r", "저항", "2 kΩ", C[1], R[0], "accent"), N("i", "전류", "3 mA", C[0], R[1], "accent")], edges: [{ from: "v", to: "i" }, { from: "r", to: "i" }], highlight: ["r"] },
      takeaway: "**저항** 2 kΩ에 6 V면 **전류**는 3 mA",
      narration: "선형 저항에서는 전압을 저항으로 나눈다. 6 V를 2 kΩ으로 나누면 전류는 3 mA다.",
      mentions: ["저항", "전압", "전류"],
    },
  ],
};

/* 12절 handoff */
export const EL_LC_NEXT: ShortExplainerSpec = {
  id: "el-lc-next",
  tag: "12절 예측",
  question: "먼저 예측해 볼까?",
  scenes: [
    {
      label: "바꾸기",
      title: "한 갈래의 저항을 바꾼다",
      subtitle: "답을 보기 전에 정한다",
      diagram: { nodes: [N("chg", "한 갈래", "저항 바꿈", C[0], R[0], "accent"), N("other", "다른 갈래", "전류는?", C[1], R[1])], edges: [{ from: "chg", to: "other" }] },
      takeaway: "**한 갈래**를 바꾸면 **다른 갈래**는?",
      narration: "한 갈래의 저항을 바꿨을 때 다른 갈래의 전류가 어떻게 될지 먼저 적는다.",
      mentions: ["한 갈래", "다른 갈래"],
    },
    {
      label: "확인",
      title: "갈림길과 고리 조건으로 맞춰 본다",
      subtitle: "세 질문이 아래에 있다",
      diagram: { nodes: [N("chg", "한 갈래", "저항 바꿈", C[0], R[0]), N("other", "다른 갈래", "전류는?", C[1], R[1]), N("check", "확인", "7·8·11절", C[0], R[2], "accent")], edges: [{ from: "chg", to: "other" }, { from: "chg", to: "check" }], highlight: ["check"] },
      takeaway: "예측한 뒤 **확인**할 절로 간다",
      narration: "예측을 적은 뒤 7절, 8절, 11절에서 확인한다.",
      mentions: ["확인"],
    },
    {
      label: "다음",
      title: "다음 글은 각 부품의 열을 비교한다",
      subtitle: "그다음은 시간 변화",
      diagram: { nodes: [N("chg", "한 갈래", "저항 바꿈", C[0], R[0]), N("other", "다른 갈래", "전류는?", C[1], R[1]), N("check", "확인", "7·8·11절", C[0], R[2]), N("heat", "다음 글", "부품의 열", C[0], R[3], "accent"), N("time", "그다음", "축전기", C[1], R[3], "muted")], edges: [{ from: "chg", to: "other" }, { from: "chg", to: "check" }, { from: "check", to: "heat" }, { from: "heat", to: "time" }], highlight: ["heat"] },
      takeaway: "**다음 글**에서 열, **그다음**에 축전기",
      narration: "다음 글은 각 부품의 열과 전력 정격을 비교한다. 그다음에는 축전기를 넣어 시간에 따라 따라간다.",
      mentions: ["다음 글", "그다음", "축전기"],
    },
  ],
};
