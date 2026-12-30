import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * circuits/lumped-circuit-and-conservation 글 머리 큰 그림. 구체물은 12 V 전원 → 첫 부품 → 두 갈래 회로 하나다.
 * 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 small-circuit,
 * 장면 7 solve, 8 junction, 9 loop, 10 power, 11 limits, 12 handoff.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SRC = (role: string) => N("src", "공급 장치", role, C[0], R[0]);
const FIRST = (role: string, tone: ShortNode["tone"] = "base") => N("first", "첫 부품", role, C[0], R[1], tone);
const LEFT = (role: string, tone: ShortNode["tone"] = "base") => N("left", "왼쪽", role, C[0], R[2], tone);
const RIGHT = (role: string, tone: ShortNode["tone"] = "base") => N("right", "오른쪽", role, C[1], R[2], tone);
const KCL = N("kcl", "갈림길 합", "6−3−3=0", C[0], R[3], "store");
const KVL = N("kvl", "한 바퀴 합", "12−6−6=0", C[1], R[3], "store");
const WIRES = [{ from: "src", to: "first" }, { from: "first", to: "left" }, { from: "first", to: "right" }];
const mark = (text: string) => [{ x: 222, y: 99, text }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-lumped",
  tag: "회로 1장",
  question: "세 흐름은 어떻게 정해질까",
  scenes: [
    {
      label: "질문",
      title: "한 갈래를 바꾸면 왜 다른 갈래도 변할까",
      subtitle: "갈림길 하나에서 시작",
      diagram: { nodes: [SRC("길 하나"), N("node", "갈림길", "숫자는?", C[0], R[1], "accent")], edges: [{ from: "src", to: "node" }] },
      takeaway: "**갈림길**의 숫자를 함께 정해야 한다",
      narration: "공급 장치 뒤의 길이 갈림길에서 둘로 나뉜다. 세 흐름은 함께 정해진다.",
      mentions: ["공급 장치", "갈림길"],
    },
    {
      label: "입출력",
      title: "넣는 조건과 알아낼 흐름을 나눈다",
      subtitle: "안은 아직 열지 않는다",
      diagram: { nodes: [SRC("세기"), N("node", "연결 장치", "부품·모양", C[0], R[1], "accent"), N("ans", "알아낼 것", "세 흐름", C[1], R[1])], edges: [{ from: "src", to: "node" }, { from: "node", to: "ans" }], highlight: ["ans"] },
      takeaway: "**연결 장치**를 상자로 두고 **알아낼 것**을 정한다",
      narration: "공급의 세기, 부품, 연결 모양을 넣는다. 연결 장치에서 알아낼 것은 세 흐름이다.",
      mentions: ["연결 장치", "알아낼 것"],
    },
    {
      label: "세 부품",
      title: "12 V와 저항 세 개를 놓는다",
      subtitle: "모두 설명용 가정",
      diagram: { nodes: [SRC("12 V"), FIRST("1 kΩ", "accent"), N("pair", "두 갈래", "각 2 kΩ", C[0], R[2], "accent")], edges: [{ from: "src", to: "first" }, { from: "first", to: "pair" }], highlight: ["first", "pair"] },
      takeaway: "**첫 부품** 1 kΩ 뒤에 **두 갈래**가 있다",
      narration: "12 V 뒤에 1 kΩ 첫 부품과 2 kΩ 두 갈래를 둔다.",
      mentions: ["첫 부품", "두 갈래"],
    },
    {
      label: "배선",
      title: "두 갈래는 같은 두 점에 나란히 닿는다",
      subtitle: "아래쪽을 0 V로 고른다",
      diagram: { nodes: [SRC("12 V"), FIRST("1 kΩ"), LEFT("2 kΩ"), RIGHT("2 kΩ")], edges: WIRES, marks: mark("갈림길 ? V"), highlight: ["left", "right"] },
      takeaway: "**왼쪽**과 **오른쪽**은 나란한 두 길이다",
      narration: "왼쪽과 오른쪽은 차례로 지나는 길이 아니다. 아래 0 V에서 잰 갈림길 값은 아직 모른다.",
      mentions: ["왼쪽", "오른쪽"],
    },
    {
      label: "분배",
      title: "들어온 6이 나뉘는 비는 부품이 정한다",
      subtitle: "합만으로는 모자란다",
      diagram: { nodes: [SRC("12 V"), FIRST("6 들어옴"), LEFT("3? 2?", "warn"), RIGHT("3? 4?", "warn")], edges: WIRES },
      takeaway: "**왼쪽**과 **오른쪽**의 몫은 합만으로 모른다",
      narration: "3과 3도 2와 4도 합은 6이다. 왼쪽과 오른쪽의 부품 성질까지 함께 써야 한다.",
      mentions: ["왼쪽", "오른쪽"],
    },
    {
      label: "단위",
      title: "갈림길 6 V에서 한 갈래는 3 mA",
      subtitle: "선형 저항 모델",
      diagram: { nodes: [SRC("12 V"), FIRST("1 kΩ"), LEFT("6V÷2kΩ", "accent"), RIGHT("2 kΩ")], edges: WIRES, marks: mark("갈림길 6 V"), highlight: ["left"] },
      takeaway: "**왼쪽**에는 6 V ÷ 2 kΩ = 3 mA가 흐른다",
      narration: "전압은 두 점의 차이, 전류는 1초당 전하다. 갈림길 6 V이면 왼쪽에 3 mA가 흐른다.",
      mentions: ["왼쪽", "갈림길 6 V"],
    },
    {
      label: "풀기",
      title: "유입과 유출을 같게 두어 V를 구한다",
      subtitle: "(12−V)/1000 = V/1000",
      diagram: { nodes: [SRC("12 V"), FIRST("6 mA"), LEFT("3 mA"), RIGHT("3 mA")], edges: WIRES, marks: mark("갈림길 6 V") },
      takeaway: "**갈림길 6 V**에서 6·3·3 mA가 나온다",
      narration: "갈림길 전압을 V로 두고 풀면 갈림길 6 V다. 첫 부품 6 mA, 왼쪽과 오른쪽은 3 mA다.",
      mentions: ["갈림길 6 V", "첫 부품", "왼쪽", "오른쪽"],
    },
    {
      label: "전류",
      title: "갈림길 경계에서 들고 난 양을 센다",
      subtitle: "전하가 쌓이지 않을 때",
      diagram: { nodes: [SRC("12 V"), FIRST("6 mA"), LEFT("3 mA"), RIGHT("3 mA"), KCL], edges: WIRES, marks: mark("갈림길 6 V"), highlight: ["kcl"] },
      takeaway: "**갈림길 합**은 6−3−3=0 mA",
      narration: "갈림길 합을 부호를 붙여 세면 0이다. 전하가 계속 쌓이지 않는다는 보존 조건이다.",
      mentions: ["갈림길 합"],
    },
    {
      label: "전압",
      title: "한 바퀴를 돌면 차이의 합은 0",
      subtitle: "변하는 자기 선속은 무시",
      diagram: { nodes: [SRC("12 V"), FIRST("6 mA"), LEFT("3 mA"), RIGHT("3 mA"), KCL, KVL], edges: WIRES, marks: mark("갈림길 6 V"), highlight: ["kvl"] },
      takeaway: "**한 바퀴 합**은 12−6−6=0 V",
      narration: "12 V 올라 6 V씩 두 번 내려온다. 한 바퀴 합은 0이다.",
      mentions: ["한 바퀴 합"],
    },
    {
      label: "전력",
      title: "준 72 mW와 쓴 전력을 맞춘다",
      subtitle: "전압 × 전류",
      diagram: { nodes: [SRC("72 mW"), FIRST("36 mW", "accent"), LEFT("18 mW", "accent"), RIGHT("18 mW", "accent"), KCL, KVL], edges: WIRES },
      takeaway: "**공급 장치** 72 mW = 36 + 18 + 18 mW",
      narration: "공급 장치가 72 mW를 주고 첫 부품이 36 mW, 왼쪽과 오른쪽이 18 mW씩 쓴다.",
      mentions: ["공급 장치", "첫 부품", "왼쪽", "오른쪽"],
    },
    {
      label: "한계",
      title: "점과 선으로 줄일 수 없는 때가 있다",
      subtitle: "전파·유도·전하 축적",
      diagram: { nodes: [SRC("12 V"), FIRST("6 mA"), LEFT("3 mA"), RIGHT("3 mA"), KCL, KVL, N("lim", "근사 한계", "긴 선·유도", C[1], R[0], "warn")], edges: WIRES, highlight: ["lim"] },
      takeaway: "**근사 한계**에서는 회로를 다시 펼친다",
      narration: "긴 선의 전파 지연, 빠른 유도, 쌓이는 전하가 크면 근사 한계를 넘는다.",
      mentions: ["근사 한계"],
    },
    {
      label: "예측",
      title: "오른쪽을 1 kΩ로 바꾸면 왼쪽은?",
      subtitle: "먼저 예측하고 확인",
      diagram: { nodes: [SRC("12 V"), FIRST("? mA"), LEFT("? mA", "warn"), RIGHT("1 kΩ", "accent"), { ...KCL, label: "교체 전 갈림길" }, { ...KVL, label: "교체 전 고리" }, N("next", "다음 글", "부품의 열", C[1], R[0])], edges: WIRES, highlight: ["right", "next"] },
      takeaway: "**오른쪽**을 바꾼 결과를 먼저 적는다",
      narration: "오른쪽을 1 kΩ로 바꿨을 때 왼쪽이 어떻게 될지 먼저 예측한다. 다음 글은 부품의 열을 본다.",
      mentions: ["오른쪽", "왼쪽", "다음 글"],
    },
  ] satisfies ShortScene[],
};
