// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 diffusion, 7 bias, 8 calculation, 9 ratio, 10 limits, 11 handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: devices/pn-junction-and-rectification. 3권 1장 "접합 전류" 칸을 확대한 그림이다.
 * 구체물은 p형·n형을 이은 작은 접합 하나이고, 위 줄의 단자 전압과 단자 전류는 모든 장면에 남는다.
 * 숫자(300 K, 10¹⁶, 1 pA, 25.85 mV, ±0.5 V, 0.6 V, 0.251 mA, 12.03 mA, −1 pA, 47.9배)는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["전자공학", "접합 전류"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const V = (role: string, tone: Tone = "base") => N("volt", "단자 전압", role, C[0], R[0], tone);
const I = (role: string, tone: Tone = "base") => N("cur", "단자 전류", role, C[1], R[0], tone);
const DEV = (role: string, tone: Tone = "accent"): ShortNode => ({ ...N("dev", "작은 접합", role, C[0], R[1], tone), w: 284 });
const P = (role: string, tone: Tone = "base") => N("p", "왼쪽 p형", role, C[0], R[1], tone);
const Nn = (role: string, tone: Tone = "base") => N("n", "오른쪽 n형", role, C[1], R[1], tone);
const A = (label: string, role: string, tone: Tone = "base") => N("a", label, role, C[0], R[2], tone);
const B = (label: string, role: string, tone: Tone = "base") => N("b", label, role, C[1], R[2], tone);
const X = (label: string, role: string, tone: Tone = "base") => N("x", label, role, C[0], R[3], tone);
const Y = (label: string, role: string, tone: Tone = "base") => N("y", label, role, C[1], R[3], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-pn-article",
  tag: "접합 전류",
  question: "방향 따라 왜 다를까?",
  scenes: [
    {
      label: "방향",
      title: "방향을 뒤집으면 전류 크기가 확 달라진다",
      subtitle: "1절 · 가상 접합",
      diagram: {
        nodes: [V("+0.5 · −0.5 V", "accent"), I("mA와 pA", "accent"), DEV("두 영역을 이은 것")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }],
        zoom: ZOOM,
        highlight: ["volt", "cur"],
      },
      takeaway: "**작은 접합**은 방향만 바꿔도 전류가 크게 갈린다",
      narration: "(가정) 작은 접합에 0.5 V를 걸면 약 0.251 mA, −0.5 V를 걸면 약 −1 pA가 흐른다. 단자 전압의 부호만 바꾼 결과다.",
      mentions: ["작은 접합", "단자 전압"],
    },
    {
      label: "밖",
      title: "온도와 소자는 두고 전압만 바꾼다",
      subtitle: "2절 · 정하는 것과 읽는 것",
      diagram: {
        nodes: [V("p형 − n형", "accent"), I("p→n이 양수", "accent"), DEV("같은 소자·온도", "base")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }],
        zoom: ZOOM,
        highlight: ["cur"],
      },
      takeaway: "**단자 전류**는 p형에서 n형 쪽이 양수다",
      narration: "온도와 작은 접합은 그대로 두고 전압만 바꾼다. 단자 전류는 정공이 많은 쪽에서 전자가 많은 쪽을 양수로 센다.",
      mentions: ["단자 전류", "작은 접합"],
    },
    {
      label: "사례",
      title: "300 K 소자 하나에 세 전압을 건다",
      subtitle: "3절 · 가정한 수치",
      diagram: {
        nodes: [V("p형 − n형"), I("p→n이 양수"), DEV("300 K · 10¹⁶씩"), A("+0.5 V", "0.251 mA", "accent"), B("+0.6 V", "12.03 mA", "accent"), X("−0.5 V", "약 −1 pA", "store")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**+0.6 V**는 **+0.5 V**보다 전류가 약 48배다",
      narration: "(가정) 300 K에서 +0.5 V는 0.251 mA, +0.6 V는 12.03 mA, −0.5 V는 약 −1 pA다.",
      mentions: ["+0.5 V", "+0.6 V", "−0.5 V"],
    },
    {
      label: "남는 것",
      title: "이동 전하는 건너가고 이온은 남는다",
      subtitle: "4절 · 경계의 변화",
      diagram: {
        nodes: [V("0 V"), I("아직 모름", "muted"), P("정공 많음"), Nn("전자 많음"), A("− 이온", "왼쪽에 남음", "warn"), B("+ 이온", "오른쪽에 남음", "warn")],
        edges: [{ from: "p", to: "n", dir: "both" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "건너간 자리에 붙박인 **− 이온**과 **+ 이온**이 드러난다",
      narration: "전자는 왼쪽으로, 정공은 오른쪽으로 건너간다. 붙박인 이온은 따라가지 않아 왼쪽에 − 이온, 오른쪽에 + 이온이 남는다.",
      mentions: ["− 이온", "+ 이온"],
    },
    {
      label: "평형",
      title: "남은 전하의 전기장이 퍼짐을 되민다",
      subtitle: "5절 · 두 흐름",
      diagram: {
        nodes: [V("0 V"), I("순전류 0", "accent"), P("정공 많음"), Nn("전자 많음"), A("− 이온", "왼쪽에 남음"), B("+ 이온", "오른쪽에 남음"), X("퍼지는 흐름", "농도 차이"), Y("되미는 흐름", "전기장", "accent")],
        edges: [{ from: "p", to: "n", dir: "both" }, { from: "x", to: "y", dir: "both" }],
        zoom: ZOOM,
        highlight: ["x", "y"],
      },
      takeaway: "**순전류 0**은 내부 **전기장** 0과 같은 말이 아니다",
      narration: "퍼지는 흐름과 전기장이 되미는 흐름이 맞서 순전류 0이 된다. 안에는 전기장이 그대로 있다.",
      mentions: ["퍼지는 흐름", "되미는 흐름", "전기장", "순전류 0"],
    },
    {
      label: "이름",
      title: "확산, 공핍 영역, 내장 전위",
      subtitle: "6절 · 이름 붙이기",
      diagram: {
        nodes: [V("0 V"), I("순전류 0"), P("정공 많음"), Nn("전자 많음"), A("공핍 영역", "이온만 남음", "accent"), B("내장 전위", "경계의 전위차", "accent"), X("확산", "농도 차이"), Y("전기장", "n → p 방향")],
        edges: [{ from: "p", to: "n", dir: "both" }, { from: "x", to: "y", dir: "both" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**공핍 영역**의 **전기장**이 **확산**을 막아 선다",
      narration: "농도 차이의 이동이 확산이고, 이온만 남은 자리가 공핍 영역, 거기 걸린 전위차가 내장 전위다. 전기장은 n에서 p로 향한다.",
      mentions: ["확산", "공핍 영역", "내장 전위", "전기장"],
    },
    {
      label: "전압",
      title: "바깥 전압이 장벽을 낮추거나 높인다",
      subtitle: "7절 · 바이어스",
      diagram: {
        nodes: [V("+0.5 · −0.5 V", "accent"), I("mA 또는 pA"), P("정공 많음"), Nn("전자 많음"), A("순방향", "장벽 낮아짐", "accent"), B("역방향", "장벽 높아짐", "store")],
        edges: [{ from: "p", to: "n", dir: "both" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**순방향**은 장벽을 낮추고 **역방향**은 높인다",
      narration: "p형을 높이는 순방향에서는 장벽 낮아짐으로 약 0.251 mA가, 낮추는 역방향에서는 장벽 높아짐으로 약 −1 pA만 흐른다.",
      mentions: ["순방향", "역방향", "장벽 낮아짐", "장벽 높아짐"],
    },
    {
      label: "식",
      title: "전압을 열전압으로 나눠 지수에 넣는다",
      subtitle: "8절 · 이상식",
      diagram: {
        nodes: [V("V"), I("I"), A("열전압", "25.85 mV", "accent"), B("포화 전류", "1 pA (가정)", "store"), DEV("I = Is(e^(V/VT)−1)", "base")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }, { from: "a", to: "dev" }, { from: "b", to: "dev" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**열전압**만큼 오를 때마다 지수 입력이 1씩 는다",
      narration: "단자 전압을 열전압 25.85 mV로 나눠 지수에 넣고 1을 뺀 뒤, 가정한 포화 전류 1 pA를 곱한다.",
      mentions: ["단자 전압", "열전압", "포화 전류"],
    },
    {
      label: "48배",
      title: "0.1 V는 열전압의 약 3.87배다",
      subtitle: "9절 · 검산",
      diagram: {
        nodes: [V("0.5 → 0.6 V"), I("12.03 mA"), DEV("Is는 약분", "base"), A("지수 차이", "약 3.87", "accent"), B("전류비", "약 47.9배", "accent")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }, { from: "a", to: "b" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**지수 차이** 3.87이 **전류비** 약 47.9배가 된다",
      narration: "두 전압의 전류를 나누면 Is는 약분되고, 지수 차이 약 3.87에서 전류비 약 47.9배가 나온다.",
      mentions: ["지수 차이", "전류비"],
    },
    {
      label: "범위",
      title: "0.6 V라는 고정 문턱은 없다",
      subtitle: "10절 · 모형의 범위",
      diagram: {
        nodes: [V("0.5 V에도"), I("0.251 mA"), DEV("이상식의 계산값", "base"), A("켜짐 기준", "회로가 정함", "accent"), B("실제 소자", "저항·재결합", "warn"), X("큰 역전압", "항복 가능", "warn"), Y("확인할 것", "데이터시트", "accent")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }],
        zoom: ZOOM,
        highlight: ["a", "y"],
      },
      takeaway: "**켜짐 기준**은 회로가, 한계는 **데이터시트**가 말한다",
      narration: "켜짐 기준 전류는 회로가 정한다. 실제 소자는 저항·재결합과 항복 때문에 이상식에서 벗어나므로 데이터시트를 확인한다.",
      mentions: ["켜짐 기준", "실제 소자", "저항·재결합", "항복", "데이터시트"],
    },
    {
      label: "다음",
      title: "방향과 전압을 바꿔 예측해 본다",
      subtitle: "11절 · 예측",
      diagram: {
        nodes: [V("0 V라면?", "accent"), I("왜 0일까?"), DEV("지금: 직접 연결", "base"), A("절연층 너머", "전극", "store"), B("표면 전하", "다음 글", "accent")],
        edges: [{ from: "volt", to: "dev" }, { from: "dev", to: "cur" }, { from: "a", to: "b" }],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "다음은 **절연층 너머**에서 **표면 전하**를 바꾼다",
      narration: "0 V의 접합을 두고 먼저 답해 본 뒤, 다음에는 절연층 너머의 전극으로 표면 전하를 바꾼다.",
      mentions: ["절연층 너머", "표면 전하"],
    },
  ],
};
