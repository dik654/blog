// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 two-paths, 장면 8 heat, 장면 9 rating, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: circuits/resistance-and-power-dissipation(1권 회로 1장의 "소비 전력" 칸을 확대한 그림).
 * 주인공은 바꾸지 않은 "첫 1 kΩ"이다. 장면이 절을 지나며 이 부품에 적히는 값이 바뀐다.
 * 숫자는 모두 글에 있는 값이다(회로 값은 가정, 정격은 글이 인용한 데이터시트 값).
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const src = (role = "12 V") => N("src", "전원", role, C[0], R[0], "muted");
const first = (role: string) => N("first", "첫 1 kΩ", role, C[1], R[0], "accent");
const joint = (role: string) => N("joint", "갈림길", role, C[1], R[1]);
const left = (role: string) => N("left", "왼쪽 2 kΩ", role, C[0], R[2]);
const right = (role: string) => N("right", "오른쪽", role, C[1], R[2]);

const FEED = { from: "src", to: "first" };
const DOWN = { from: "first", to: "joint" };
const TO_R = { from: "joint", to: "right" };
const TO_L = { from: "joint", to: "left", dir: "none" as const };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-rp-head",
  tag: "저항과 열",
  question: "한쪽만 바꾸면 열은?",
  scenes: [
    {
      label: "뜻밖",
      title: "오른쪽만 바꿨는데 첫 부품의 열이 는다",
      subtitle: "1절 · 36에서 51.84 mW로",
      diagram: {
        nodes: [src(), first("36→51.84 mW"), N("right", "오른쪽", "2 → 1 kΩ", C[1], R[2], "warn")],
        edges: [FEED, { from: "first", to: "right" }],
        highlight: ["first"],
      },
      takeaway: "바꾼 곳은 **오른쪽**, 뜨거워진 곳은 **첫 1 kΩ**",
      narration: "갈라지는 회로에서 오른쪽 부품만 바꿨더니 손대지 않은 첫 1 kΩ의 열이 36에서 51.84 mW로 커진다(가정).",
      mentions: ["오른쪽", "첫 1 kΩ"],
    },
    {
      label: "상자",
      title: "하나로 줄여 흐름을 구하고 다시 펼친다",
      subtitle: "2절 · 상자는 내부를 숨긴다",
      diagram: {
        nodes: [src(), first("다시 펼침"), N("right", "오른쪽", "다시 펼침", C[1], R[2]), N("box", "상자 하나", "입구만 본다", C[0], R[1], "store")],
        edges: [FEED, { from: "first", to: "right" }],
        highlight: ["box"],
      },
      takeaway: "**상자 하나**로는 부품별 열을 알 수 없다",
      narration: "전원에서 본 연결을 상자 하나로 줄여 흐름을 구한 다음, 다시 펼쳐 부품마다 열을 센다.",
      mentions: ["전원", "상자 하나"],
    },
    {
      label: "사례",
      title: "6 mA가 7.2 mA가 되고 왼쪽은 오히려 준다",
      subtitle: "3절 · 2를 1로",
      diagram: {
        nodes: [src(), first("6→7.2 mA"), left("3→2.4 mA"), right("3→4.8 mA")],
        edges: [FEED, { from: "first", to: "left" }, { from: "first", to: "right" }],
        highlight: ["left"],
      },
      takeaway: "**왼쪽 2 kΩ**은 그대로인데 흐름이 줄었다",
      narration: "오른쪽을 1 kΩ으로 바꾸면 첫 길은 7.2 mA로 늘고 왼쪽 2 kΩ은 2.4 mA로 줄며 오른쪽은 4.8 mA가 된다(가정).",
      mentions: ["왼쪽 2 kΩ", "오른쪽"],
    },
    {
      label: "모양",
      title: "모두 지나는 길과 나눠 지나는 길",
      subtitle: "4절 · 같은 두 점",
      diagram: {
        nodes: [src(), first("모두 지남"), joint("여기서 나뉨"), left("나눠 지남"), right("나눠 지남")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["joint"],
      },
      takeaway: "**갈림길** 앞은 모두 지나고 뒤는 나눠 지난다",
      narration: "첫 1 kΩ은 모든 흐름이 지나고, 갈림길 뒤의 두 갈래는 같은 두 점을 함께 써서 받는 전압이 같다.",
      mentions: ["첫 1 kΩ", "갈림길"],
    },
    {
      label: "조건",
      title: "입구에서 같아야 바꿔 넣을 수 있다",
      subtitle: "5절 · 4 kΩ이 아닌 이유",
      diagram: {
        nodes: [src(), first("차례로"), joint("6 V"), left("3 mA"), N("right", "오른쪽", "2 kΩ 3 mA", C[1], R[2]), N("eq", "바꿔 넣기", "1 kΩ 6 mA", C[0], R[3], "store")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["eq"],
      },
      takeaway: "**바꿔 넣기**의 조건은 같은 전압에 같은 전류",
      narration: "원래의 2 kΩ 두 갈래는 6 V에서 합 6 mA를 흘리므로, 바꿔 넣기에 쓸 값은 4 kΩ이 아니라 1 kΩ이다.",
      mentions: ["바꿔 넣기"],
    },
    {
      label: "이름",
      title: "직렬은 더하고 병렬은 역수를 더한다",
      subtitle: "6절 · 직렬·병렬·등가",
      diagram: {
        nodes: [src(), first("직렬"), joint("6 V"), left("병렬"), right("병렬"), N("eq", "등가저항", "1 kΩ 6 mA", C[0], R[3], "store")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["eq"],
      },
      takeaway: "**등가저항**은 입구의 전압·전류만 같다",
      narration: "같은 흐름이 차례로 지나면 직렬, 같은 두 점에 붙으면 병렬이고, 입구에서 같게 보이는 대체값이 등가저항이다.",
      mentions: ["직렬", "병렬", "등가저항"],
    },
    {
      label: "계산",
      title: "5/3 kΩ, 7.2 mA, 그리고 갈림길 4.8 V",
      subtitle: "7절 · 줄였다가 펼치기",
      diagram: {
        nodes: [src(), first("7.2 mA"), joint("4.8 V"), left("2.4 mA"), right("4.8 mA"), N("eq", "등가저항", "5/3 kΩ", C[0], R[3], "store")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["joint"],
      },
      takeaway: "**갈림길** 전압이 6 V에서 4.8 V로 내려간다",
      narration: "전체 등가저항 5/3 kΩ에서 7.2 mA를 얻고, 첫 1 kΩ의 7.2 V를 빼면 갈림길이 4.8 V라서 왼쪽 2.4, 오른쪽 4.8 mA다.",
      mentions: ["등가저항", "갈림길"],
    },
    {
      label: "열",
      title: "부품마다 자기 전류를 넣어 열을 센다",
      subtitle: "8절 · 합은 86.4 mW",
      diagram: {
        nodes: [src("86.4 mW 공급"), first("51.84 mW"), joint("4.8 V"), left("11.52 mW"), right("23.04 mW"), N("sum", "세 열의 합", "86.4 mW", C[0], R[3], "store")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["first"],
      },
      takeaway: "가장 뜨거운 자리는 **첫 1 kΩ**이다",
      narration: "첫 1 kΩ 51.84, 왼쪽 11.52, 오른쪽 23.04 mW이고 세 열의 합은 전원이 낸 86.4 mW와 같다.",
      mentions: ["첫 1 kΩ", "세 열의 합"],
    },
    {
      label: "정격",
      title: "첫 부품의 열을 표의 허용값과 견준다",
      subtitle: "9절 · 표준 100 mW",
      diagram: {
        nodes: [src(), first("51.84 mW"), joint("4.8 V"), left("11.52 mW"), right("23.04 mW"), N("limit", "표준 정격", "100 mW", C[0], R[1], "warn"), N("direct", "12 V 직결", "144 mW", C[0], R[3], "warn")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["limit"],
      },
      takeaway: "51.84 mW는 **표준 정격** 아래, **12 V 직결**은 위",
      narration: "70 °C 기준 표준 정격 100 mW보다 첫 부품의 열은 낮지만, 같은 1 kΩ을 12 V 직결하면 144 mW로 넘는다.",
      mentions: ["표준 정격", "12 V 직결"],
    },
    {
      label: "한계",
      title: "허용차와 장착 조건까지 넣어 다시 본다",
      subtitle: "10절 · 공칭값 너머",
      diagram: {
        nodes: [src(), first("공칭값"), joint("같이 변함"), left("같이 변함"), right("같이 변함"), N("tol", "허용차", "±1%·±5%", C[0], R[1], "warn"), N("mount", "장착 조건", "온도·기판", C[0], R[3], "warn")],
        edges: [FEED, DOWN, TO_R, TO_L],
        highlight: ["tol", "mount"],
      },
      takeaway: "**허용차**와 **장착 조건**이 판단을 바꾼다",
      narration: "첫 1 kΩ의 값은 공칭값이라 허용차만큼 달라질 수 있고, 내도 되는 열은 장착 조건인 주변 온도와 기판에도 달린다.",
      mentions: ["허용차", "장착 조건"],
    },
  ],
};
